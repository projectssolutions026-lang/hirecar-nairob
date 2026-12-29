import vehicles from '../data/vehicles.json';
import routes from '../data/routes.json';
import { site } from '../config';
export type Band = { min: number; max: number };
export function convertUsd(value: number, rate: number = site.usdRate) { return Math.round(value / rate); }
export function estimateHire(input: { vehicleSlug: string; days: number; withDriver: boolean; startDate?: string; corporate?: boolean }) {
  const v = vehicles.find(x => x.slug === input.vehicleSlug);
  if (!v) throw new Error('Choose a listed vehicle.');
  if (input.withDriver && !v.chauffeurAvailable) throw new Error(`${v.name} is not listed with a driver. Choose self-drive.`);
  if (!input.withDriver && !v.selfDriveAvailable) throw new Error(`${v.name} is not listed for self-drive. Choose with driver.`);
  const days = Math.max(1, Math.floor(input.days || 1));
  const rates = v.rates as Record<string, Band | undefined>;
  const baseBand = input.withDriver ? (rates.withDriverDaily ?? rates.selfDriveDaily) : (rates.selfDriveDaily ?? rates.withDriverDaily);
  const band = days >= 30 ? (rates.monthly ? { min: rates.monthly.min / 30, max: rates.monthly.max / 30 } : (baseBand ? { min: baseBand.min * 0.65, max: baseBand.max * 0.75 } : undefined)) : days >= 7 ? (rates.weeklyPerDay ?? baseBand) : baseBand;
  if (!band) throw new Error('No indicative rate is listed for this vehicle.');
  const driver = input.withDriver ? (v.driverFeeDaily ?? {min:0,max:0}) : {min:0,max:0};
  const peak = input.startDate ? (() => { const m = new Date(input.startDate + 'T12:00:00').getMonth()+1; return [6,7,8,12,1].includes(m); })() : false;
  const factor = peak ? 1.15 : 1;
  const low = Math.round((band.min + driver.min) * days * factor);
  const high = Math.round((band.max + driver.max) * days * factor);
  return { low, high, usdLow: convertUsd(low), usdHigh: convertUsd(high), deposit: v.deposit ?? null, peak, vehicle: v.name, days };
}
export function estimateAirport(zone: string, passengers: number, bags: number) {
  const route = routes.find(r => r.slug === 'jkia-nairobi')!;
  const base = ({cbd:{min:2500,max:4000},westlands:{min:3000,max:4500},kilimani:{min:3000,max:4500},karen:{min:3500,max:5000},runda:{min:3500,max:5000},gigiri:{min:3000,max:5000},langata:{min:3000,max:4500}} as Record<string,Band>)[zone] ?? route.transferPrice ?? {min:2500,max:4500};
  const multiplier = passengers > 7 || bags > 6 ? 1.8 : passengers > 4 || bags > 3 ? 1.35 : 1;
  const low = Math.round(base.min * multiplier / 100) * 100, high = Math.round(base.max * multiplier / 100) * 100;
  return { low, high, usdLow: convertUsd(low), usdHigh: convertUsd(high) };
}
