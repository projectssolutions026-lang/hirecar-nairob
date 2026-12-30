import vehicles from '../data/vehicles.json';
import { estimateHire } from './pricing';

const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
export const localToday = () => { const n = new Date(); return new Date(n.getTime() - n.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const ksh = (n: number) => n.toLocaleString('en-KE');

type Estimate = ReturnType<typeof estimateHire>;

/** Shared wiring for the home page and full cost estimator. */
export function setupHireEstimator(o: { form: string; days: string; result: string; onResult?: (r: Estimate, withDriver: boolean, startDate: string) => void; onReset?: () => void }) {
  const form = el<HTMLFormElement>(o.form);
  if (!form) return;
  const vehicle = el<HTMLSelectElement>('vehicle')!, driver = el<HTMLSelectElement>('driver')!;
  const start = el<HTMLInputElement>('start')!, out = el<HTMLDivElement>(o.result)!;
  start.min = localToday();
  // Only offer the driving arrangements this vehicle actually has.
  const syncDriver = () => {
    const v = vehicles.find(x => x.slug === vehicle.value)!;
    driver.options[0].disabled = !v.selfDriveAvailable;
    driver.options[1].disabled = !v.chauffeurAvailable;
    if (driver.selectedOptions[0].disabled) driver.value = v.selfDriveAvailable ? 'no' : 'yes';
  };
  syncDriver();
  vehicle.addEventListener('change', syncDriver);
  // A changed input makes the shown estimate stale.
  form.addEventListener('input', () => { out.hidden = true; o.onReset?.(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const withDriver = driver.value === 'yes';
    out.hidden = false;
    try {
      const r = estimateHire({ vehicleSlug: vehicle.value, days: Number(el<HTMLInputElement>(o.days)!.value), withDriver, startDate: start.value });
      out.innerHTML = `<b>${r.vehicle} · ${r.days} ${r.days === 1 ? 'day' : 'days'}</b><br><strong>KSh ${ksh(r.low)}–${ksh(r.high)}</strong><br>Approx. USD ${ksh(r.usdLow)}–${ksh(r.usdHigh)}<br>${r.peak ? 'Peak-season allowance included.' : 'No peak-season allowance applied.'}<br>Deposit: ${r.deposit ? `KSh ${ksh(r.deposit.min)}–${ksh(r.deposit.max)}` : 'Confirm with operator'}<br><small>Estimate only; final quote confirmed on WhatsApp.</small>`;
      o.onResult?.(r, withDriver, start.value);
    } catch (err) {
      out.textContent = (err as Error).message;
      o.onReset?.();
    }
  });
}
