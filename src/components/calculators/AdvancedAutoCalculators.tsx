import React, { useMemo, useState } from 'react';
import {
  ActionToolbar,
  CurrencyCode,
  EstimateNotice,
  FieldInput,
  ResultCard,
  ValidationAlert,
  formatMoney,
  formatNum,
  parsePositive,
} from './CalculatorShell';

// 16. Electric Vehicle Charging Cost Calculator
export function EvChargingCostCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [mode, setMode] = useState<'session' | 'distance'>('session');

  // Session mode
  const [batteryKwh, setBatteryKwh] = useState('40');
  const [startSoc, setStartSoc] = useState('20');
  const [targetSoc, setTargetSoc] = useState('80');
  const [tariff, setTariff] = useState('8');
  const [lossPct, setLossPct] = useState('10');

  // Distance mode
  const [tripKm, setTripKm] = useState('300');
  const [efficiencyUnit, setEfficiencyUnit] = useState<'kmPerKwh' | 'whPerKm'>('kmPerKwh');
  const [evEfficiency, setEvEfficiency] = useState('7.5');

  // Optional ICE comparison
  const [iceMileage, setIceMileage] = useState('15');
  const [iceFuelPrice, setIceFuelPrice] = useState('102');

  const loadExample = () => {
    setMode('session');
    setBatteryKwh('40');
    setStartSoc('20');
    setTargetSoc('80');
    setTariff('8');
    setLossPct('10');
    setTripKm('300');
    setEfficiencyUnit('kmPerKwh');
    setEvEfficiency('7.5');
    setIceMileage('15');
    setIceFuelPrice('102');
  };

  const reset = () => {
    setBatteryKwh('');
    setStartSoc('20');
    setTargetSoc('80');
    setTariff('');
    setLossPct('10');
    setTripKm('');
    setEvEfficiency('');
    setIceMileage('');
    setIceFuelPrice('');
  };

  const result = useMemo(() => {
    const t = parsePositive(tariff);
    const loss = lossPct.trim() === '' ? 0 : parsePositive(lossPct);

    if (!Number.isFinite(t) || t <= 0) return { ok: false as const, error: 'Enter a valid electricity tariff per kWh.' };
    if (!Number.isFinite(loss) || loss < 0 || loss >= 50) {
      return { ok: false as const, error: 'Charging efficiency loss must be between 0% and 49%.' };
    }

    const efficiencyFactor = 1 - loss / 100;
    let netEnergyKwh = 0;
    let billedEnergyKwh = 0;
    let totalCost = 0;
    let costPerKm = 0;
    let rangeEstimatedKm = 0;

    if (mode === 'session') {
      const cap = parsePositive(batteryKwh);
      const s = parsePositive(startSoc);
      const tgt = parsePositive(targetSoc);
      const eff = evEfficiency.trim() === '' ? 0 : parsePositive(evEfficiency);

      if (!Number.isFinite(cap) || cap <= 0) return { ok: false as const, error: 'Enter a valid usable battery capacity in kWh.' };
      if (!Number.isFinite(s) || s < 0 || s >= 100) return { ok: false as const, error: 'Start charge % must be between 0 and 99.' };
      if (!Number.isFinite(tgt) || tgt <= s || tgt > 100) {
        return { ok: false as const, error: 'Target charge % must be greater than Start % and at most 100%.' };
      }

      netEnergyKwh = cap * ((tgt - s) / 100);
      billedEnergyKwh = netEnergyKwh / efficiencyFactor;
      totalCost = billedEnergyKwh * t;

      if (Number.isFinite(eff) && eff > 0) {
        const kmPerKwh = efficiencyUnit === 'kmPerKwh' ? eff : 1000 / eff;
        rangeEstimatedKm = netEnergyKwh * kmPerKwh;
        costPerKm = rangeEstimatedKm > 0 ? totalCost / rangeEstimatedKm : 0;
      }
    } else {
      const dist = parsePositive(tripKm);
      const eff = parsePositive(evEfficiency);
      if (!Number.isFinite(dist) || dist <= 0) return { ok: false as const, error: 'Enter a valid trip distance greater than 0.' };
      if (!Number.isFinite(eff) || eff <= 0) return { ok: false as const, error: 'Enter a valid EV energy efficiency.' };

      const kmPerKwh = efficiencyUnit === 'kmPerKwh' ? eff : 1000 / eff;
      netEnergyKwh = dist / kmPerKwh;
      billedEnergyKwh = netEnergyKwh / efficiencyFactor;
      totalCost = billedEnergyKwh * t;
      rangeEstimatedKm = dist;
      costPerKm = totalCost / dist;
    }

    // Optional ICE comparison
    const iceMil = iceMileage.trim() === '' ? 0 : parsePositive(iceMileage);
    const icePrice = iceFuelPrice.trim() === '' ? 0 : parsePositive(iceFuelPrice);
    const iceCostPerKm = iceMil > 0 && icePrice > 0 ? icePrice / iceMil : 0;
    const iceEquivalentTotal = iceCostPerKm > 0 && rangeEstimatedKm > 0 ? iceCostPerKm * rangeEstimatedKm : 0;
    const savingsTotal = iceEquivalentTotal > 0 ? iceEquivalentTotal - totalCost : 0;

    return {
      ok: true as const,
      netEnergyKwh,
      billedEnergyKwh,
      totalCost,
      costPerKm,
      rangeEstimatedKm,
      iceCostPerKm,
      iceEquivalentTotal,
      savingsTotal,
    };
  }, [mode, batteryKwh, startSoc, targetSoc, tariff, lossPct, tripKm, efficiencyUnit, evEfficiency, iceMileage, iceFuelPrice]);

  const copyText =
    result.ok
      ? `EV Charging Cost Estimate — RajAutoBox.online\nBattery Energy Added: ${formatNum(result.netEnergyKwh)} kWh\nWall Meter Energy (incl. ${lossPct}% loss): ${formatNum(result.billedEnergyKwh)} kWh\nTotal Charging Cost: ${formatMoney(result.totalCost, currency)}${
          result.costPerKm > 0 ? `\nEV Electricity Cost/km: ${formatMoney(result.costPerKm, currency)}/km` : ''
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

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-1 border border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => setMode('session')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              mode === 'session' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
            }`}
          >
            Battery Charge Session
          </button>
          <button
            type="button"
            onClick={() => setMode('distance')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              mode === 'distance' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
            }`}
          >
            Trip Distance Cost
          </button>
        </div>

        <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-0.5 border border-neutral-200 dark:border-neutral-800 text-xs">
          <button
            type="button"
            onClick={() => {
              if (efficiencyUnit !== 'kmPerKwh') {
                const v = parsePositive(evEfficiency);
                if (Number.isFinite(v) && v > 0) setEvEfficiency((1000 / v).toFixed(2));
                setEfficiencyUnit('kmPerKwh');
              }
            }}
            className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
              efficiencyUnit === 'kmPerKwh' ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717]' : 'text-neutral-500'
            }`}
          >
            km/kWh
          </button>
          <button
            type="button"
            onClick={() => {
              if (efficiencyUnit !== 'whPerKm') {
                const v = parsePositive(evEfficiency);
                if (Number.isFinite(v) && v > 0) setEvEfficiency((1000 / v).toFixed(0));
                setEfficiencyUnit('whPerKm');
              }
            }}
            className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
              efficiencyUnit === 'whPerKm' ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717]' : 'text-neutral-500'
            }`}
          >
            Wh/km
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {mode === 'session' ? (
          <>
            <FieldInput id="ev-cap" label="Usable Battery Capacity" value={batteryKwh} onChange={setBatteryKwh} unit="kWh" />
            <FieldInput id="ev-s" label="Current Charge (Start %)" value={startSoc} onChange={setStartSoc} unit="%" />
            <FieldInput id="ev-t" label="Target Charge (End %)" value={targetSoc} onChange={setTargetSoc} unit="%" />
          </>
        ) : (
          <FieldInput id="ev-dist" label="Trip Distance" value={tripKm} onChange={setTripKm} unit="km" />
        )}

        <FieldInput
          id="ev-eff"
          label={`EV Efficiency (${efficiencyUnit === 'kmPerKwh' ? 'km/kWh' : 'Wh/km'})`}
          value={evEfficiency}
          onChange={setEvEfficiency}
          unit={efficiencyUnit === 'kmPerKwh' ? 'km/kWh' : 'Wh/km'}
        />
        <FieldInput id="ev-tariff" label="Electricity Tariff" value={tariff} onChange={setTariff} unit={`${currency}/kWh`} />
        <FieldInput id="ev-loss" label="Charger Conversion Loss" value={lossPct} onChange={setLossPct} unit="%" helper="Typical AC home loss: 8%–12%" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
        <FieldInput id="ev-ice-mil" label="Compare vs Petrol Car Mileage (Optional)" value={iceMileage} onChange={setIceMileage} unit="km/L" />
        <FieldInput id="ev-ice-fp" label="Compare vs Petrol Price (Optional)" value={iceFuelPrice} onChange={setIceFuelPrice} unit={`${currency}/L`} />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label="Total Charging Cost"
              value={formatMoney(result.totalCost, currency)}
              subtext={`Billed ${formatNum(result.billedEnergyKwh)} kWh at wall meter`}
            />
            <ResultCard
              label="Battery Energy Added"
              value={`${formatNum(result.netEnergyKwh)} kWh`}
              subtext={`+${formatNum(result.billedEnergyKwh - result.netEnergyKwh)} kWh charger loss`}
            />
            <ResultCard
              label="EV Running Cost / km"
              value={result.costPerKm > 0 ? `${formatMoney(result.costPerKm, currency)}/km` : '—'}
              subtext={result.rangeEstimatedKm > 0 ? `Est. range: ${formatNum(result.rangeEstimatedKm, 0)} km` : 'Add efficiency for range'}
            />
            <ResultCard
              label="Savings vs Petrol"
              value={result.iceEquivalentTotal > 0 ? formatMoney(result.savingsTotal, currency) : '—'}
              subtext={
                result.iceCostPerKm > 0
                  ? `Petrol: ${formatMoney(result.iceCostPerKm, currency)}/km`
                  : 'Enter petrol inputs to compare'
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

// 17. Vehicle Comparison Calculator
export function VehicleComparisonCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [annualKm, setAnnualKm] = useState('15000');
  const [years, setYears] = useState('5');

  const [nameA, setNameA] = useState('Vehicle A (Petrol)');
  const [priceA, setPriceA] = useState('1050000');
  const [mileageA, setMileageA] = useState('15');
  const [fuelPriceA, setFuelPriceA] = useState('102');
  const [maintA, setMaintA] = useState('14000');
  const [insA, setInsA] = useState('26000');

  const [nameB, setNameB] = useState('Vehicle B (Hybrid / Diesel)');
  const [priceB, setPriceB] = useState('1350000');
  const [mileageB, setMileageB] = useState('23');
  const [fuelPriceB, setFuelPriceB] = useState('102');
  const [maintB, setMaintB] = useState('16000');
  const [insB, setInsB] = useState('31000');

  const loadExample = () => {
    setAnnualKm('15000');
    setYears('5');
    setNameA('Vehicle A (Petrol)');
    setPriceA('1050000');
    setMileageA('15');
    setFuelPriceA('102');
    setMaintA('14000');
    setInsA('26000');
    setNameB('Vehicle B (Hybrid)');
    setPriceB('1350000');
    setMileageB('23');
    setFuelPriceB('102');
    setMaintB('16000');
    setInsB('31000');
  };

  const reset = () => {
    setAnnualKm('12000');
    setYears('5');
    setPriceA('');
    setMileageA('');
    setFuelPriceA('');
    setMaintA('0');
    setInsA('0');
    setPriceB('');
    setMileageB('');
    setFuelPriceB('');
    setMaintB('0');
    setInsB('0');
  };

  const result = useMemo(() => {
    const kmYr = parsePositive(annualKm);
    const yrs = parsePositive(years);
    const pA = parsePositive(priceA);
    const mA = parsePositive(mileageA);
    const fA = parsePositive(fuelPriceA);
    const mtA = maintA.trim() === '' ? 0 : parsePositive(maintA);
    const inA = insA.trim() === '' ? 0 : parsePositive(insA);

    const pB = parsePositive(priceB);
    const mB = parsePositive(mileageB);
    const fB = parsePositive(fuelPriceB);
    const mtB = maintB.trim() === '' ? 0 : parsePositive(maintB);
    const inB = insB.trim() === '' ? 0 : parsePositive(insB);

    if (!Number.isFinite(kmYr) || kmYr <= 0) return { ok: false as const, error: 'Enter a valid shared annual distance greater than 0.' };
    if (!Number.isFinite(yrs) || yrs <= 0 || yrs > 25) return { ok: false as const, error: 'Ownership period must be between 1 and 25 years.' };
    if ([pA, mA, pB, mB].some((n) => !Number.isFinite(n) || n <= 0)) {
      return { ok: false as const, error: 'Enter positive purchase prices and mileages for both Vehicle A and Vehicle B.' };
    }
    if ([fA, mtA, inA, fB, mtB, inB].some((n) => !Number.isFinite(n) || n < 0)) {
      return { ok: false as const, error: 'Fuel prices, maintenance, and insurance inputs cannot be negative.' };
    }

    const totalKm = kmYr * yrs;
    const annualFuelA = (kmYr / mA) * fA;
    const annualRunA = annualFuelA + mtA + inA;
    const totalA = pA + annualRunA * yrs;
    const costPerKmA = totalA / totalKm;

    const annualFuelB = (kmYr / mB) * fB;
    const annualRunB = annualFuelB + mtB + inB;
    const totalB = pB + annualRunB * yrs;
    const costPerKmB = totalB / totalKm;

    const lowerTotalLabel = totalA === totalB ? 'Tie' : totalA < totalB ? nameA || 'Vehicle A' : nameB || 'Vehicle B';
    const totalSavings = Math.abs(totalA - totalB);

    // Break-even calculation if one costs more upfront but has lower annual running cost
    let breakEvenYears: number | null = null;
    let breakEvenNote = 'No break-even crossover (one option is lower both upfront and annually).';
    if (pB > pA && annualRunB < annualRunA) {
      breakEvenYears = (pB - pA) / (annualRunA - annualRunB);
      breakEvenNote = `${nameB || 'Vehicle B'} recovers its ${formatMoney(pB - pA, currency, 0)} upfront premium in ${breakEvenYears.toFixed(1)} years.`;
    } else if (pA > pB && annualRunA < annualRunB) {
      breakEvenYears = (pA - pB) / (annualRunB - annualRunA);
      breakEvenNote = `${nameA || 'Vehicle A'} recovers its ${formatMoney(pA - pB, currency, 0)} upfront premium in ${breakEvenYears.toFixed(1)} years.`;
    }

    return {
      ok: true as const,
      totalKm,
      annualFuelA,
      annualRunA,
      totalA,
      costPerKmA,
      annualFuelB,
      annualRunB,
      totalB,
      costPerKmB,
      lowerTotalLabel,
      totalSavings,
      breakEvenYears,
      breakEvenNote,
    };
  }, [annualKm, years, nameA, priceA, mileageA, fuelPriceA, maintA, insA, nameB, priceB, mileageB, fuelPriceB, maintB, insB, currency]);

  const copyText =
    result.ok
      ? `Vehicle Comparison (${years} yrs · ${annualKm} km/yr) — RajAutoBox.online\n${nameA}: ${formatMoney(result.totalA, currency, 0)} total (${formatMoney(result.costPerKmA, currency)}/km)\n${nameB}: ${formatMoney(result.totalB, currency, 0)} total (${formatMoney(result.costPerKmB, currency)}/km)\nLower Total Outlay: ${result.lowerTotalLabel} by ${formatMoney(result.totalSavings, currency, 0)}\n${result.breakEvenNote}`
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <FieldInput id="cmp-km" label="Shared Annual Distance" value={annualKm} onChange={setAnnualKm} unit="km/yr" />
        <FieldInput id="cmp-yrs" label="Comparison Horizon" value={years} onChange={setYears} min={1} step="1" unit="years" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        {/* Vehicle A */}
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/50 dark:bg-[#101114] space-y-3.5">
          <input
            type="text"
            value={nameA}
            onChange={(e) => setNameA(e.target.value)}
            aria-label="Vehicle A Name"
            className="w-full font-display font-bold text-base bg-transparent border-b border-neutral-200 dark:border-neutral-800 pb-2 text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FieldInput id="cmp-pa" label="Purchase Price" value={priceA} onChange={setPriceA} unit={currency} />
            <FieldInput id="cmp-ma" label="Mileage" value={mileageA} onChange={setMileageA} unit="km/L" />
            <FieldInput id="cmp-fa" label="Fuel / Energy Price" value={fuelPriceA} onChange={setFuelPriceA} unit={currency} />
            <FieldInput id="cmp-mta" label="Annual Maintenance" value={maintA} onChange={setMaintA} unit={`${currency}/yr`} />
            <FieldInput id="cmp-ina" label="Annual Insurance" value={insA} onChange={setInsA} unit={`${currency}/yr`} />
          </div>
        </div>

        {/* Vehicle B */}
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/50 dark:bg-[#101114] space-y-3.5">
          <input
            type="text"
            value={nameB}
            onChange={(e) => setNameB(e.target.value)}
            aria-label="Vehicle B Name"
            className="w-full font-display font-bold text-base bg-transparent border-b border-neutral-200 dark:border-neutral-800 pb-2 text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FieldInput id="cmp-pb" label="Purchase Price" value={priceB} onChange={setPriceB} unit={currency} />
            <FieldInput id="cmp-mb" label="Mileage" value={mileageB} onChange={setMileageB} unit="km/L" />
            <FieldInput id="cmp-fb" label="Fuel / Energy Price" value={fuelPriceB} onChange={setFuelPriceB} unit={currency} />
            <FieldInput id="cmp-mtb" label="Annual Maintenance" value={maintB} onChange={setMaintB} unit={`${currency}/yr`} />
            <FieldInput id="cmp-inb" label="Annual Insurance" value={insB} onChange={setInsB} unit={`${currency}/yr`} />
          </div>
        </div>
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <ResultCard
              accent
              label={`Lower ${years}-Year Total Cost`}
              value={result.lowerTotalLabel}
              subtext={`Saves ${formatMoney(result.totalSavings, currency, 0)} over ${years} yrs`}
            />
            <ResultCard
              label="Break-Even Point"
              value={result.breakEvenYears !== null ? `${result.breakEvenYears.toFixed(1)} Years` : 'Direct Winner'}
              subtext={result.breakEvenNote}
            />
            <ResultCard
              label="Annual Running Gap"
              value={`${formatMoney(Math.abs(result.annualRunA - result.annualRunB), currency, 0)}/yr`}
              subtext={
                result.annualRunA < result.annualRunB
                  ? `${nameA} runs cheaper annually`
                  : `${nameB} runs cheaper annually`
              }
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50 dark:bg-[#101114] text-neutral-600 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Metric</th>
                  <th className="px-4 py-2.5 font-semibold">{nameA || 'Vehicle A'}</th>
                  <th className="px-4 py-2.5 font-semibold">{nameB || 'Vehicle B'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/70 tabular-nums font-mono">
                <tr>
                  <td className="px-4 py-2.5 font-sans font-medium text-neutral-600 dark:text-neutral-300">Annual Fuel Cost</td>
                  <td className="px-4 py-2.5">{formatMoney(result.annualFuelA, currency, 0)}</td>
                  <td className="px-4 py-2.5">{formatMoney(result.annualFuelB, currency, 0)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-sans font-medium text-neutral-600 dark:text-neutral-300">Annual Running Cost</td>
                  <td className="px-4 py-2.5">{formatMoney(result.annualRunA, currency, 0)}</td>
                  <td className="px-4 py-2.5">{formatMoney(result.annualRunB, currency, 0)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-sans font-semibold text-neutral-900 dark:text-white">{years}-Year Total Cost</td>
                  <td className="px-4 py-2.5 font-semibold text-neutral-900 dark:text-white">{formatMoney(result.totalA, currency, 0)}</td>
                  <td className="px-4 py-2.5 font-semibold text-neutral-900 dark:text-white">{formatMoney(result.totalB, currency, 0)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-sans font-medium text-neutral-600 dark:text-neutral-300">Combined Cost / km</td>
                  <td className="px-4 py-2.5">{formatMoney(result.costPerKmA, currency)}/km</td>
                  <td className="px-4 py-2.5">{formatMoney(result.costPerKmB, currency)}/km</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// 18. Tyre Size Comparison Calculator
export function TyreSizeComparisonCalculator() {
  const [w1, setW1] = useState('195');
  const [a1, setA1] = useState('55');
  const [r1, setR1] = useState('16');

  const [w2, setW2] = useState('205');
  const [a2, setA2] = useState('55');
  const [r2, setR2] = useState('16');

  const loadExample = () => {
    setW1('195');
    setA1('55');
    setR1('16');
    setW2('205');
    setA2('55');
    setR2('16');
  };

  const reset = () => {
    setW1('');
    setA1('');
    setR1('');
    setW2('');
    setA2('');
    setR2('');
  };

  const result = useMemo(() => {
    const W1 = parsePositive(w1);
    const A1 = parsePositive(a1);
    const R1 = parsePositive(r1);
    const W2 = parsePositive(w2);
    const A2 = parsePositive(a2);
    const R2 = parsePositive(r2);

    if ([W1, W2].some((v) => !Number.isFinite(v) || v < 60 || v > 450)) {
      return { ok: false as const, error: 'Enter valid tyre section widths between 60 mm and 450 mm (e.g. 195 or 205).' };
    }
    if ([A1, A2].some((v) => !Number.isFinite(v) || v < 20 || v > 100)) {
      return { ok: false as const, error: 'Enter valid aspect ratios between 20% and 100% (e.g. 55 or 60).' };
    }
    if ([R1, R2].some((v) => !Number.isFinite(v) || v < 8 || v > 26)) {
      return { ok: false as const, error: 'Enter valid rim diameters between 8 and 26 inches (e.g. 15, 16, 17).' };
    }

    const calcTyre = (width: number, aspect: number, rimIn: number) => {
      const sidewallMm = width * (aspect / 100);
      const rimMm = rimIn * 25.4;
      const diameterMm = 2 * sidewallMm + rimMm;
      const diameterIn = diameterMm / 25.4;
      const circumferenceMm = Math.PI * diameterMm;
      const revsPerKm = 1_000_000 / circumferenceMm;
      return { width, aspect, rimIn, rimMm, sidewallMm, diameterMm, diameterIn, circumferenceMm, revsPerKm };
    };

    const t1 = calcTyre(W1, A1, R1);
    const t2 = calcTyre(W2, A2, R2);

    const diameterDiffMm = t2.diameterMm - t1.diameterMm;
    const diameterDiffPct = (diameterDiffMm / t1.diameterMm) * 100;
    const sidewallDiffMm = t2.sidewallMm - t1.sidewallMm;
    const clearanceChangeMm = diameterDiffMm / 2;
    const circumferenceDiffMm = t2.circumferenceMm - t1.circumferenceMm;
    const withinTolerance = Math.abs(diameterDiffPct) <= 3;

    const speedChecks = [40, 60, 80, 100, 120].map((indicated) => ({
      indicated,
      actual: indicated * (t2.diameterMm / t1.diameterMm),
    }));

    return {
      ok: true as const,
      t1,
      t2,
      diameterDiffMm,
      diameterDiffPct,
      sidewallDiffMm,
      clearanceChangeMm,
      circumferenceDiffMm,
      withinTolerance,
      speedChecks,
    };
  }, [w1, a1, r1, w2, a2, r2]);

  const copyText =
    result.ok
      ? `Tyre Size Comparison (${w1}/${a1} R${r1} vs ${w2}/${a2} R${r2}) — RajAutoBox.online\nOEM Diameter: ${result.t1.diameterMm.toFixed(1)} mm | New Diameter: ${result.t2.diameterMm.toFixed(1)} mm\nDiameter Difference: ${result.diameterDiffMm >= 0 ? '+' : ''}${result.diameterDiffMm.toFixed(1)} mm (${result.diameterDiffPct >= 0 ? '+' : ''}${result.diameterDiffPct.toFixed(2)}%)\nGround Clearance Shift: ${result.clearanceChangeMm >= 0 ? '+' : ''}${result.clearanceChangeMm.toFixed(1)} mm\nStatus: ${result.withinTolerance ? 'Within ±3% guideline' : 'Exceeds ±3% guideline'}`
      : undefined;

  return (
    <div>
      <ActionToolbar onLoadExample={loadExample} onReset={reset} copyText={copyText} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/50 dark:bg-[#101114]">
          <p className="font-display font-bold text-sm text-neutral-900 dark:text-white mb-3">
            Current (OEM) Tyre — <span className="font-mono text-[#DC2626]">{w1 || '—'}/{a1 || '—'} R{r1 || '—'}</span>
          </p>
          <div className="grid grid-cols-3 gap-3">
            <FieldInput id="t1-w" label="Width" value={w1} onChange={setW1} unit="mm" />
            <FieldInput id="t1-a" label="Aspect" value={a1} onChange={setA1} unit="%" />
            <FieldInput id="t1-r" label="Rim" value={r1} onChange={setR1} unit="in" />
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/50 dark:bg-[#101114]">
          <p className="font-display font-bold text-sm text-neutral-900 dark:text-white mb-3">
            New / Proposed Tyre — <span className="font-mono text-[#F97316]">{w2 || '—'}/{a2 || '—'} R{r2 || '—'}</span>
          </p>
          <div className="grid grid-cols-3 gap-3">
            <FieldInput id="t2-w" label="Width" value={w2} onChange={setW2} unit="mm" />
            <FieldInput id="t2-a" label="Aspect" value={a2} onChange={setA2} unit="%" />
            <FieldInput id="t2-r" label="Rim" value={r2} onChange={setR2} unit="in" />
          </div>
        </div>
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label="Diameter Difference"
              value={`${result.diameterDiffPct >= 0 ? '+' : ''}${result.diameterDiffPct.toFixed(2)}%`}
              subtext={`${result.diameterDiffMm >= 0 ? '+' : ''}${result.diameterDiffMm.toFixed(1)} mm (${
                result.withinTolerance ? 'Within ±3% range' : 'Exceeds ±3% guideline'
              })`}
            />
            <ResultCard
              label="Ground Clearance Shift"
              value={`${result.clearanceChangeMm >= 0 ? '+' : ''}${result.clearanceChangeMm.toFixed(1)} mm`}
              subtext="Half of diameter difference"
            />
            <ResultCard
              label="Sidewall Height Change"
              value={`${result.sidewallDiffMm >= 0 ? '+' : ''}${result.sidewallDiffMm.toFixed(1)} mm`}
              subtext={`${result.t1.sidewallMm.toFixed(1)} → ${result.t2.sidewallMm.toFixed(1)} mm`}
            />
            <ResultCard
              label="At 100 km/h Indicated"
              value={`${result.speedChecks[3].actual.toFixed(1)} km/h`}
              subtext="Actual road speed"
            />
          </div>

          {/* Scaled Tyre Profile Overlay Visual + Dimension Table */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#101114] p-4 flex flex-col items-center justify-center">
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">Scaled Profile Overlay</p>
              {(() => {
                const maxD = Math.max(result.t1.diameterMm, result.t2.diameterMm);
                const scale = 78 / (maxD / 2);
                const rOut1 = (result.t1.diameterMm / 2) * scale;
                const rRim1 = (result.t1.rimMm / 2) * scale;
                const rOut2 = (result.t2.diameterMm / 2) * scale;
                const rRim2 = (result.t2.rimMm / 2) * scale;
                return (
                  <svg viewBox="0 0 200 200" className="w-44 h-44" role="img" aria-label="Scaled comparison of OEM and new tyre diameters">
                    <circle cx="100" cy="100" r={rOut1} fill="none" stroke="#94A3B8" strokeWidth="3" strokeDasharray="5 3" />
                    <circle cx="100" cy="100" r={rRim1} fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
                    <circle cx="100" cy="100" r={rOut2} fill="none" stroke="#DC2626" strokeWidth="3" />
                    <circle cx="100" cy="100" r={rRim2} fill="none" stroke="#F97316" strokeWidth="2" />
                    <circle cx="100" cy="100" r="6" fill="#171717" className="dark:fill-neutral-200" />
                  </svg>
                );
              })()}
              <div className="flex items-center gap-4 text-xs mt-1">
                <span className="flex items-center gap-1.5 text-neutral-500">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-[#94A3B8]" /> OEM
                </span>
                <span className="flex items-center gap-1.5 text-[#DC2626] font-semibold">
                  <span className="w-3 h-0.5 bg-[#DC2626]" /> New Tyre
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-neutral-50 dark:bg-[#101114] text-neutral-600 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Dimension</th>
                    <th className="px-4 py-2.5 font-semibold">OEM ({w1}/{a1} R{r1})</th>
                    <th className="px-4 py-2.5 font-semibold">New ({w2}/{a2} R{r2})</th>
                    <th className="px-4 py-2.5 font-semibold">Diff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/70 tabular-nums font-mono">
                  <tr>
                    <td className="px-4 py-2 font-sans font-medium text-neutral-700 dark:text-neutral-300">Sidewall Height</td>
                    <td className="px-4 py-2">{result.t1.sidewallMm.toFixed(1)} mm</td>
                    <td className="px-4 py-2">{result.t2.sidewallMm.toFixed(1)} mm</td>
                    <td className="px-4 py-2">{result.sidewallDiffMm >= 0 ? '+' : ''}{result.sidewallDiffMm.toFixed(1)} mm</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-medium text-neutral-700 dark:text-neutral-300">Overall Diameter</td>
                    <td className="px-4 py-2">{result.t1.diameterMm.toFixed(1)} mm</td>
                    <td className="px-4 py-2">{result.t2.diameterMm.toFixed(1)} mm</td>
                    <td className="px-4 py-2 font-semibold text-[#DC2626] dark:text-[#F87171]">
                      {result.diameterDiffPct >= 0 ? '+' : ''}{result.diameterDiffPct.toFixed(2)}%
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-medium text-neutral-700 dark:text-neutral-300">Circumference</td>
                    <td className="px-4 py-2">{result.t1.circumferenceMm.toFixed(1)} mm</td>
                    <td className="px-4 py-2">{result.t2.circumferenceMm.toFixed(1)} mm</td>
                    <td className="px-4 py-2">{result.circumferenceDiffMm >= 0 ? '+' : ''}{result.circumferenceDiffMm.toFixed(1)} mm</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-medium text-neutral-700 dark:text-neutral-300">Revs / km</td>
                    <td className="px-4 py-2">{result.t1.revsPerKm.toFixed(1)}</td>
                    <td className="px-4 py-2">{result.t2.revsPerKm.toFixed(1)}</td>
                    <td className="px-4 py-2">{(result.t2.revsPerKm - result.t1.revsPerKm).toFixed(1)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50 dark:bg-[#101114] text-neutral-600 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                <tr>
                  <th className="px-4 py-2 font-semibold">Speedometer Reading</th>
                  {result.speedChecks.map((s) => (
                    <th key={s.indicated} className="px-4 py-2 font-mono">{s.indicated} km/h</th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono tabular-nums">
                <tr>
                  <td className="px-4 py-2.5 font-sans font-semibold text-neutral-900 dark:text-white">Actual Road Speed</td>
                  {result.speedChecks.map((s) => (
                    <td key={s.indicated} className="px-4 py-2.5 font-semibold text-[#DC2626] dark:text-[#F87171]">
                      {s.actual.toFixed(1)} km/h
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <EstimateNotice text="Tyre geometry uses standard ISO metric formulas. Always verify fender clearance, wheel rim J-width, load rating, and speed index before fitting non-OEM tyres." />
        </div>
      )}
    </div>
  );
}
