import React, { useMemo, useState } from 'react';
import {
  ActionToolbar,
  BreakdownBar,
  CurrencyCode,
  EstimateNotice,
  FieldInput,
  ResultCard,
  ValidationAlert,
  formatMoney,
  formatNum,
  parsePositive,
} from './CalculatorShell';

// 6 & 7. Car Ownership Cost & Bike Ownership Cost Calculator
export function VehicleOwnershipCalculator({ mode }: { mode: 'car' | 'bike' }) {
  const isBike = mode === 'bike';
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const [purchasePrice, setPurchasePrice] = useState(isBike ? '165000' : '1200000');
  const [resaleValue, setResaleValue] = useState(isBike ? '80000' : '600000');
  const [years, setYears] = useState('5');
  const [annualKm, setAnnualKm] = useState(isBike ? '8000' : '12000');
  const [mileage, setMileage] = useState(isBike ? '45' : '15');
  const [fuelPrice, setFuelPrice] = useState('102');
  const [annualMaint, setAnnualMaint] = useState(isBike ? '6000' : '15000');
  const [annualIns, setAnnualIns] = useState(isBike ? '3000' : '28000');
  const [annualOther, setAnnualOther] = useState(isBike ? '2000' : '12000');

  const loadExample = () => {
    setPurchasePrice(isBike ? '165000' : '1200000');
    setResaleValue(isBike ? '80000' : '600000');
    setYears('5');
    setAnnualKm(isBike ? '8000' : '12000');
    setMileage(isBike ? '45' : '15');
    setFuelPrice('102');
    setAnnualMaint(isBike ? '6000' : '15000');
    setAnnualIns(isBike ? '3000' : '28000');
    setAnnualOther(isBike ? '2000' : '12000');
  };

  const reset = () => {
    setPurchasePrice('');
    setResaleValue('0');
    setYears('5');
    setAnnualKm('');
    setMileage('');
    setFuelPrice('');
    setAnnualMaint('0');
    setAnnualIns('0');
    setAnnualOther('0');
  };

  const result = useMemo(() => {
    const p = parsePositive(purchasePrice);
    const r = resaleValue.trim() === '' ? 0 : parsePositive(resaleValue);
    const y = parsePositive(years);
    const kmYr = parsePositive(annualKm);
    const mil = parsePositive(mileage);
    const fp = parsePositive(fuelPrice);
    const maint = annualMaint.trim() === '' ? 0 : parsePositive(annualMaint);
    const ins = annualIns.trim() === '' ? 0 : parsePositive(annualIns);
    const other = annualOther.trim() === '' ? 0 : parsePositive(annualOther);

    if (!Number.isFinite(p) || p <= 0) return { ok: false as const, error: 'Enter a valid vehicle purchase price.' };
    if (!Number.isFinite(y) || y <= 0 || y > 30) return { ok: false as const, error: 'Enter an ownership period between 1 and 30 years.' };
    if (!Number.isFinite(kmYr) || kmYr < 0) return { ok: false as const, error: 'Annual distance cannot be negative.' };
    if (kmYr > 0 && (!Number.isFinite(mil) || mil <= 0)) return { ok: false as const, error: 'Enter a valid mileage greater than 0.' };
    if (kmYr > 0 && (!Number.isFinite(fp) || fp < 0)) return { ok: false as const, error: 'Enter a valid fuel price.' };
    if ([r, maint, ins, other].some((n) => !Number.isFinite(n) || n < 0)) {
      return { ok: false as const, error: 'Resale, maintenance, insurance, and other expenses cannot be negative.' };
    }

    const totalKm = kmYr * y;
    const depreciation = Math.max(0, p - r);
    const totalFuel = kmYr > 0 ? (totalKm / mil) * fp : 0;
    const totalMaint = maint * y;
    const totalIns = ins * y;
    const totalOther = other * y;

    const grossOutflow = p + totalFuel + totalMaint + totalIns + totalOther;
    const netCost = depreciation + totalFuel + totalMaint + totalIns + totalOther;
    const annualCost = netCost / y;
    const monthlyCost = netCost / (y * 12);
    const costPerKm = totalKm > 0 ? netCost / totalKm : 0;

    return {
      ok: true as const,
      totalKm,
      depreciation,
      totalFuel,
      totalMaint,
      totalIns,
      totalOther,
      grossOutflow,
      netCost,
      annualCost,
      monthlyCost,
      costPerKm,
    };
  }, [purchasePrice, resaleValue, years, annualKm, mileage, fuelPrice, annualMaint, annualIns, annualOther]);

  const copyText =
    result.ok
      ? `${isBike ? 'Bike' : 'Car'} Ownership Cost (${years} yrs) — RajAutoBox.online\nNet Ownership Cost: ${formatMoney(result.netCost, currency, 0)}\nAnnual Cost: ${formatMoney(result.annualCost, currency, 0)}\nMonthly Cost: ${formatMoney(result.monthlyCost, currency, 0)}\nCost per km: ${formatMoney(result.costPerKm, currency)}/km`
      : undefined;

  return (
    <div>
      <ActionToolbar
        onLoadExample={loadExample}
        onReset={reset}
        copyText={copyText}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <FieldInput id="own-price" label="On-Road Purchase Price" value={purchasePrice} onChange={setPurchasePrice} unit={currency} />
        <FieldInput id="own-resale" label="Estimated Resale Value" value={resaleValue} onChange={setResaleValue} unit={currency} />
        <FieldInput id="own-years" label="Ownership Period" value={years} onChange={setYears} min={1} step="1" unit="years" />
        <FieldInput id="own-km" label="Annual Distance Driven" value={annualKm} onChange={setAnnualKm} unit="km/yr" />
        <FieldInput id="own-mil" label="Real-World Mileage" value={mileage} onChange={setMileage} unit="km/L" />
        <FieldInput id="own-fp" label="Fuel Price per Litre" value={fuelPrice} onChange={setFuelPrice} unit={currency} />
        <FieldInput id="own-maint" label="Annual Maintenance & Tyres" value={annualMaint} onChange={setAnnualMaint} unit={`${currency}/yr`} />
        <FieldInput id="own-ins" label="Annual Insurance Renewal" value={annualIns} onChange={setAnnualIns} unit={`${currency}/yr`} />
        <FieldInput id="own-other" label="Annual Parking, Tolls & Other" value={annualOther} onChange={setAnnualOther} unit={`${currency}/yr`} />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label={`Net ${years}-Year Cost`}
              value={formatMoney(result.netCost, currency, 0)}
              subtext={`Gross outlay: ${formatMoney(result.grossOutflow, currency, 0)}`}
            />
            <ResultCard
              label="Monthly Ownership Cost"
              value={formatMoney(result.monthlyCost, currency, 0)}
              subtext={`${formatMoney(result.annualCost, currency, 0)} / year`}
            />
            <ResultCard
              label="True Cost per km"
              value={result.totalKm > 0 ? `${formatMoney(result.costPerKm, currency)}/km` : '—'}
              subtext={`Over ${formatNum(result.totalKm, 0)} km`}
            />
            <ResultCard
              label="Net Depreciation"
              value={formatMoney(result.depreciation, currency, 0)}
              subtext="Purchase minus resale"
            />
          </div>

          {result.netCost > 0 && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/70 dark:bg-[#101114]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                Cost Composition Breakdown
              </h4>
              <BreakdownBar
                items={[
                  {
                    label: 'Depreciation',
                    amountLabel: formatMoney(result.depreciation, currency, 0),
                    percent: (result.depreciation / result.netCost) * 100,
                    colorClass: 'bg-[#DC2626]',
                  },
                  {
                    label: 'Total Fuel',
                    amountLabel: formatMoney(result.totalFuel, currency, 0),
                    percent: (result.totalFuel / result.netCost) * 100,
                    colorClass: 'bg-[#F97316]',
                  },
                  {
                    label: 'Insurance',
                    amountLabel: formatMoney(result.totalIns, currency, 0),
                    percent: (result.totalIns / result.netCost) * 100,
                    colorClass: 'bg-[#171717] dark:bg-neutral-300',
                  },
                  {
                    label: 'Maintenance',
                    amountLabel: formatMoney(result.totalMaint, currency, 0),
                    percent: (result.totalMaint / result.netCost) * 100,
                    colorClass: 'bg-[#64748B]',
                  },
                  {
                    label: 'Tolls, Parking & Other',
                    amountLabel: formatMoney(result.totalOther, currency, 0),
                    percent: (result.totalOther / result.netCost) * 100,
                    colorClass: 'bg-[#94A3B8]',
                  },
                ]}
              />
            </div>
          )}
          <EstimateNotice />
        </div>
      )}
    </div>
  );
}

// 8. Vehicle Maintenance Cost Calculator
export function VehicleMaintenanceCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [months, setMonths] = useState('12');
  const [distance, setDistance] = useState('12000');
  const [routineService, setRoutineService] = useState('7500');
  const [tyresAlignment, setTyresAlignment] = useState('3500');
  const [brakesClutch, setBrakesClutch] = useState('2500');
  const [batteryElectrical, setBatteryElectrical] = useState('1200');
  const [repairsParts, setRepairsParts] = useState('1800');
  const [washingDetailing, setWashingDetailing] = useState('1500');

  const loadExample = () => {
    setMonths('12');
    setDistance('12000');
    setRoutineService('7500');
    setTyresAlignment('3500');
    setBrakesClutch('2500');
    setBatteryElectrical('1200');
    setRepairsParts('1800');
    setWashingDetailing('1500');
  };

  const reset = () => {
    setMonths('12');
    setDistance('');
    setRoutineService('0');
    setTyresAlignment('0');
    setBrakesClutch('0');
    setBatteryElectrical('0');
    setRepairsParts('0');
    setWashingDetailing('0');
  };

  const result = useMemo(() => {
    const m = parsePositive(months);
    const d = distance.trim() === '' ? 0 : parsePositive(distance);
    const entries = [
      { label: 'Routine Service & Oil', val: parsePositive(routineService || '0'), color: 'bg-[#DC2626]' },
      { label: 'Tyres & Alignment', val: parsePositive(tyresAlignment || '0'), color: 'bg-[#F97316]' },
      { label: 'Brakes & Clutch', val: parsePositive(brakesClutch || '0'), color: 'bg-[#171717] dark:bg-neutral-300' },
      { label: 'Battery & Electrical', val: parsePositive(batteryElectrical || '0'), color: 'bg-[#475569]' },
      { label: 'Repairs & Spare Parts', val: parsePositive(repairsParts || '0'), color: 'bg-[#64748B]' },
      { label: 'Washing & Detailing', val: parsePositive(washingDetailing || '0'), color: 'bg-[#94A3B8]' },
    ];

    if (!Number.isFinite(m) || m <= 0) return { ok: false as const, error: 'Enter a valid timeframe in months greater than 0.' };
    if (!Number.isFinite(d) || d < 0) return { ok: false as const, error: 'Distance driven cannot be negative.' };
    if (entries.some((e) => !Number.isFinite(e.val) || e.val < 0)) {
      return { ok: false as const, error: 'Maintenance expense items cannot be negative.' };
    }

    const total = entries.reduce((sum, e) => sum + e.val, 0);
    const monthly = total / m;
    const annualized = monthly * 12;
    const perKm = d > 0 ? total / d : 0;
    const topCategory = entries.reduce((best, curr) => (curr.val > best.val ? curr : best), entries[0]);

    return { ok: true as const, entries, total, monthly, annualized, perKm, topCategory, hasDist: d > 0 };
  }, [months, distance, routineService, tyresAlignment, brakesClutch, batteryElectrical, repairsParts, washingDetailing]);

  const copyText =
    result.ok
      ? `Vehicle Maintenance Summary (${months} mo) — RajAutoBox.online\nTotal Spend: ${formatMoney(result.total, currency, 0)}\nMonthly Reserve: ${formatMoney(result.monthly, currency, 0)}\nAnnualized Rate: ${formatMoney(result.annualized, currency, 0)}${
          result.hasDist ? `\nMaintenance Cost/km: ${formatMoney(result.perKm, currency)}/km` : ''
        }`
      : undefined;

  return (
    <div>
      <ActionToolbar
        onLoadExample={loadExample}
        onReset={reset}
        copyText={copyText}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <FieldInput id="mnt-mo" label="Time Period" value={months} onChange={setMonths} min={1} step="1" unit="months" />
        <FieldInput id="mnt-dist" label="Distance Driven (Optional)" value={distance} onChange={setDistance} unit="km" />
        <FieldInput id="mnt-srv" label="Routine Service & Oil" value={routineService} onChange={setRoutineService} unit={currency} />
        <FieldInput id="mnt-tyre" label="Tyres & Alignment" value={tyresAlignment} onChange={setTyresAlignment} unit={currency} />
        <FieldInput id="mnt-brk" label="Brakes & Clutch" value={brakesClutch} onChange={setBrakesClutch} unit={currency} />
        <FieldInput id="mnt-bat" label="Battery & Electrical" value={batteryElectrical} onChange={setBatteryElectrical} unit={currency} />
        <FieldInput id="mnt-rep" label="Repairs & Spare Parts" value={repairsParts} onChange={setRepairsParts} unit={currency} />
        <FieldInput id="mnt-wash" label="Washing & Detailing" value={washingDetailing} onChange={setWashingDetailing} unit={currency} />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label={`Total Maintenance (${months} mo)`}
              value={formatMoney(result.total, currency, 0)}
              subtext={`Top driver: ${result.total > 0 ? result.topCategory.label : 'None'}`}
            />
            <ResultCard
              label="Monthly Reserve Needed"
              value={formatMoney(result.monthly, currency, 0)}
              subtext="Set aside per month"
            />
            <ResultCard
              label="Annualized Maintenance"
              value={formatMoney(result.annualized, currency, 0)}
              subtext="12-month equivalent"
            />
            <ResultCard
              label="Maintenance Cost / km"
              value={result.hasDist ? `${formatMoney(result.perKm, currency)}/km` : '—'}
              subtext={result.hasDist ? `Over ${formatNum(parsePositive(distance), 0)} km` : 'Enter distance to view'}
            />
          </div>

          {result.total > 0 && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/70 dark:bg-[#101114]">
              <BreakdownBar
                items={result.entries.map((e) => ({
                  label: e.label,
                  amountLabel: formatMoney(e.val, currency, 0),
                  percent: (e.val / result.total) * 100,
                  colorClass: e.color,
                }))}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 9. Vehicle Depreciation Calculator
export function VehicleDepreciationCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [method, setMethod] = useState<'declining' | 'straight'>('declining');
  const [price, setPrice] = useState('1000000');
  const [years, setYears] = useState('5');
  const [rate, setRate] = useState('15');
  const [salvage, setSalvage] = useState('250000');

  const loadExample = () => {
    setMethod('declining');
    setPrice('1000000');
    setYears('5');
    setRate('15');
    setSalvage('250000');
  };

  const reset = () => {
    setPrice('');
    setYears('5');
    setRate('15');
    setSalvage('0');
  };

  const result = useMemo(() => {
    const p = parsePositive(price);
    const y = Math.floor(parsePositive(years));
    if (!Number.isFinite(p) || p <= 0) return { ok: false as const, error: 'Enter a valid original purchase price greater than 0.' };
    if (!Number.isFinite(y) || y < 1 || y > 25) return { ok: false as const, error: 'Enter a projection period between 1 and 25 years.' };

    const schedule: { year: number; startVal: number; drop: number; endVal: number; retainedPct: number }[] = [];

    if (method === 'declining') {
      const r = parsePositive(rate);
      if (!Number.isFinite(r) || r < 0 || r >= 100) {
        return { ok: false as const, error: 'Enter an annual depreciation rate between 0% and 99%.' };
      }
      let curr = p;
      for (let yr = 1; yr <= y; yr++) {
        const drop = curr * (r / 100);
        const end = Math.max(0, curr - drop);
        schedule.push({ year: yr, startVal: curr, drop, endVal: end, retainedPct: (end / p) * 100 });
        curr = end;
      }
    } else {
      const s = salvage.trim() === '' ? 0 : parsePositive(salvage);
      if (!Number.isFinite(s) || s < 0 || s > p) {
        return { ok: false as const, error: 'Salvage value must be between 0 and the original purchase price.' };
      }
      const annualDrop = (p - s) / y;
      let curr = p;
      for (let yr = 1; yr <= y; yr++) {
        const end = Math.max(s, curr - annualDrop);
        schedule.push({ year: yr, startVal: curr, drop: annualDrop, endVal: end, retainedPct: (end / p) * 100 });
        curr = end;
      }
    }

    const finalValue = schedule[schedule.length - 1].endVal;
    const totalDrop = p - finalValue;
    const totalDropPct = (totalDrop / p) * 100;
    const avgAnnualDrop = totalDrop / y;

    return { ok: true as const, schedule, finalValue, totalDrop, totalDropPct, avgAnnualDrop };
  }, [method, price, years, rate, salvage]);

  const copyText =
    result.ok
      ? `Vehicle Depreciation Estimate (${method === 'declining' ? 'Declining Balance' : 'Straight-Line'}) — RajAutoBox.online\nEstimated Value after ${years} yrs: ${formatMoney(result.finalValue, currency, 0)}\nTotal Depreciation: ${formatMoney(result.totalDrop, currency, 0)} (${result.totalDropPct.toFixed(1)}%)\nAvg Annual Drop: ${formatMoney(result.avgAnnualDrop, currency, 0)}/yr`
      : undefined;

  return (
    <div>
      <ActionToolbar
        onLoadExample={loadExample}
        onReset={reset}
        copyText={copyText}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-1 border border-neutral-200 dark:border-neutral-800 mb-5">
        <button
          type="button"
          onClick={() => setMethod('declining')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            method === 'declining' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
          }`}
        >
          Declining Balance (WDV %)
        </button>
        <button
          type="button"
          onClick={() => setMethod('straight')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            method === 'straight' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
          }`}
        >
          Straight-Line Method
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <FieldInput id="dep-price" label="Original Purchase Price" value={price} onChange={setPrice} unit={currency} />
        <FieldInput id="dep-years" label="Vehicle Age / Horizon" value={years} onChange={setYears} min={1} step="1" unit="years" />
        {method === 'declining' ? (
          <FieldInput
            id="dep-rate"
            label="Annual Depreciation Rate"
            value={rate}
            onChange={setRate}
            unit="%/yr"
            helper="Typical market assumption: 12%–20%/year"
          />
        ) : (
          <FieldInput
            id="dep-salvage"
            label="End-of-Period Salvage Value"
            value={salvage}
            onChange={setSalvage}
            unit={currency}
          />
        )}
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <ResultCard
              accent
              label={`Estimated Value (Year ${years})`}
              value={formatMoney(result.finalValue, currency, 0)}
              subtext={`${(100 - result.totalDropPct).toFixed(1)}% value retained (Estimate)`}
            />
            <ResultCard
              label="Total Value Lost"
              value={formatMoney(result.totalDrop, currency, 0)}
              subtext={`${result.totalDropPct.toFixed(1)}% cumulative drop`}
            />
            <ResultCard
              label="Average Annual Drop"
              value={formatMoney(result.avgAnnualDrop, currency, 0)}
              subtext={method === 'declining' ? `Compounded at ${rate}%/yr` : 'Uniform annual depreciation'}
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50 dark:bg-[#101114] text-neutral-600 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Year</th>
                  <th className="px-4 py-2.5 font-semibold">Start Value</th>
                  <th className="px-4 py-2.5 font-semibold">Depreciation</th>
                  <th className="px-4 py-2.5 font-semibold">Estimated End Value</th>
                  <th className="px-4 py-2.5 font-semibold">Retained</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/70 tabular-nums font-mono">
                {result.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40">
                    <td className="px-4 py-2.5 font-sans font-semibold text-neutral-900 dark:text-white">Year {row.year}</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-300">{formatMoney(row.startVal, currency, 0)}</td>
                    <td className="px-4 py-2.5 text-[#DC2626] dark:text-[#F87171]">−{formatMoney(row.drop, currency, 0)}</td>
                    <td className="px-4 py-2.5 font-semibold text-neutral-900 dark:text-white">{formatMoney(row.endVal, currency, 0)}</td>
                    <td className="px-4 py-2.5 text-neutral-500">{row.retainedPct.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <EstimateNotice text="Depreciation schedules are mathematical projections based on your chosen method and rate, not guaranteed resale prices or tax rulings." />
        </div>
      )}
    </div>
  );
}

// 10. Vehicle Resale Value Estimator
export function VehicleResaleEstimator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [originalPrice, setOriginalPrice] = useState('1000000');
  const [ageYears, setAgeYears] = useState('4');
  const [odometerKm, setOdometerKm] = useState('42000');
  const [condition, setCondition] = useState<'excellent' | 'good' | 'fair' | 'poor'>('good');
  const [owners, setOwners] = useState<'1' | '2' | '3'>('1');
  const [serviceHistory, setServiceHistory] = useState<'complete' | 'partial' | 'none'>('complete');

  const loadExample = () => {
    setOriginalPrice('1000000');
    setAgeYears('4');
    setOdometerKm('42000');
    setCondition('good');
    setOwners('1');
    setServiceHistory('complete');
  };

  const reset = () => {
    setOriginalPrice('');
    setAgeYears('3');
    setOdometerKm('30000');
    setCondition('good');
    setOwners('1');
    setServiceHistory('complete');
  };

  const result = useMemo(() => {
    const p = parsePositive(originalPrice);
    const age = parsePositive(ageYears);
    const odo = parsePositive(odometerKm);

    if (!Number.isFinite(p) || p <= 0) return { ok: false as const, error: 'Enter a valid original vehicle price.' };
    if (!Number.isFinite(age) || age < 0 || age > 30) return { ok: false as const, error: 'Enter a vehicle age between 0 and 30 years.' };
    if (!Number.isFinite(odo) || odo < 0) return { ok: false as const, error: 'Odometer reading cannot be negative.' };

    // Transparent baseline curve: 18% drop Year 1, 12% compounded subsequent years, floored at 12%
    const ageRetention =
      age === 0 ? 0.92 : Math.max(0.12, 0.82 * Math.pow(0.88, Math.max(0, age - 1)));

    // Mileage factor relative to 12,000 km/year benchmark
    const expectedKm = Math.max(1, age) * 12000;
    const kmDelta = (odo - expectedKm) / 10000;
    const mileageFactor = Math.min(1.06, Math.max(0.75, 1 - kmDelta * 0.025));

    const conditionMap = { excellent: 1.07, good: 1.0, fair: 0.88, poor: 0.72 };
    const ownerMap = { '1': 1.0, '2': 0.94, '3': 0.86 };
    const serviceMap = { complete: 1.03, partial: 0.97, none: 0.91 };

    const condFactor = conditionMap[condition];
    const ownFactor = ownerMap[owners];
    const srvFactor = serviceMap[serviceHistory];

    const midEstimate = Math.min(p * 0.95, p * ageRetention * mileageFactor * condFactor * ownFactor * srvFactor);
    const lowEstimate = midEstimate * 0.92;
    const highEstimate = Math.min(p * 0.98, midEstimate * 1.08);
    const retentionPct = (midEstimate / p) * 100;

    return {
      ok: true as const,
      ageRetention,
      mileageFactor,
      condFactor,
      ownFactor,
      srvFactor,
      lowEstimate,
      midEstimate,
      highEstimate,
      retentionPct,
    };
  }, [originalPrice, ageYears, odometerKm, condition, owners, serviceHistory]);

  const copyText =
    result.ok
      ? `Vehicle Resale Estimate (Planning Estimate Only) — RajAutoBox.online\nEstimated Range: ${formatMoney(result.lowEstimate, currency, 0)} – ${formatMoney(result.highEstimate, currency, 0)}\nMid Estimate: ${formatMoney(result.midEstimate, currency, 0)} (${result.retentionPct.toFixed(1)}% of original price)`
      : undefined;

  return (
    <div>
      <ActionToolbar
        onLoadExample={loadExample}
        onReset={reset}
        copyText={copyText}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <FieldInput id="res-price" label="Original Purchase Price" value={originalPrice} onChange={setOriginalPrice} unit={currency} />
        <FieldInput id="res-age" label="Vehicle Age" value={ageYears} onChange={setAgeYears} min={0} step="0.5" unit="years" />
        <FieldInput id="res-odo" label="Current Odometer Reading" value={odometerKm} onChange={setOdometerKm} unit="km" />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="res-cond" className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
            Vehicle Condition
          </label>
          <select
            id="res-cond"
            value={condition}
            onChange={(e) => setCondition(e.target.value as typeof condition)}
            className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white"
          >
            <option value="excellent">Excellent (+7%)</option>
            <option value="good">Good / Normal Wear (Baseline)</option>
            <option value="fair">Fair / Minor Repairs (−12%)</option>
            <option value="poor">Needs Major Work (−28%)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="res-own" className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
            Ownership Count
          </label>
          <select
            id="res-own"
            value={owners}
            onChange={(e) => setOwners(e.target.value as typeof owners)}
            className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white"
          >
            <option value="1">1st Owner (Baseline)</option>
            <option value="2">2nd Owner (−6%)</option>
            <option value="3">3rd+ Owner (−14%)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="res-srv" className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
            Service Records
          </label>
          <select
            id="res-srv"
            value={serviceHistory}
            onChange={(e) => setServiceHistory(e.target.value as typeof serviceHistory)}
            className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white"
          >
            <option value="complete">Complete Authorized History (+3%)</option>
            <option value="partial">Partial Service History (−3%)</option>
            <option value="none">No Records (−9%)</option>
          </select>
        </div>
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <ResultCard
              label="Conservative Trade-In Estimate"
              value={formatMoney(result.lowEstimate, currency, 0)}
              subtext="Dealer exchange reference"
            />
            <ResultCard
              accent
              label="Estimated Fair Value (Estimate)"
              value={formatMoney(result.midEstimate, currency, 0)}
              subtext={`${result.retentionPct.toFixed(1)}% of original price`}
            />
            <ResultCard
              label="Private-Sale Upper Estimate"
              value={formatMoney(result.highEstimate, currency, 0)}
              subtext="Well-maintained direct buyer"
            />
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#101114] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
              Transparent Adjustment Multipliers Used
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs tabular-nums font-mono">
              <div>
                <span className="text-neutral-500 block font-sans">Age Base</span>
                <strong className="text-neutral-900 dark:text-white">{(result.ageRetention * 100).toFixed(1)}%</strong>
              </div>
              <div>
                <span className="text-neutral-500 block font-sans">Odometer</span>
                <strong className="text-neutral-900 dark:text-white">×{result.mileageFactor.toFixed(2)}</strong>
              </div>
              <div>
                <span className="text-neutral-500 block font-sans">Condition</span>
                <strong className="text-neutral-900 dark:text-white">×{result.condFactor.toFixed(2)}</strong>
              </div>
              <div>
                <span className="text-neutral-500 block font-sans">Ownership</span>
                <strong className="text-neutral-900 dark:text-white">×{result.ownFactor.toFixed(2)}</strong>
              </div>
              <div>
                <span className="text-neutral-500 block font-sans">Service Log</span>
                <strong className="text-neutral-900 dark:text-white">×{result.srvFactor.toFixed(2)}</strong>
              </div>
            </div>
          </div>

          <EstimateNotice text="Resale figures are independent mathematical estimates based on your inputs—not guaranteed market offers, live dealer quotes, or certified vehicle valuations." />
        </div>
      )}
    </div>
  );
}
