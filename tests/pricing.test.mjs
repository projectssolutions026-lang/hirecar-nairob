import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../src/data/vehicles.json',import.meta.url)));
test('vehicle dataset has ten published vehicle pages',()=>{assert.equal(data.filter(v=>v.publish).length,10)});
test('all published vehicles have a rate band and unique slug',()=>{assert.equal(new Set(data.map(v=>v.slug)).size,data.length);for(const v of data.filter(x=>x.publish))assert.ok(v.rates.selfDriveDaily||v.rates.withDriverDaily)});
