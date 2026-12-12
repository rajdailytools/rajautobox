import React, { useMemo, useState } from 'react';
import {
  ActionToolbar,
  CurrencyCode,
  FieldInput,
  ResultCard,
  ValidationAlert,
  formatMoney,
  formatNum,
  parsePositive,
} from './CalculatorShell';

// 1 & 2. Car Mileage & Bike Mileage Calculator (shared engine, customized defaults & commute forecast)
export function VehicleMileageCalculator({ mode }: { mode: 'car' | 'bike' }) {
  const isBike = mode === 'bike';
  const [inputMode, setInputMode] = useState<'distance' | 'odometer'>('distance');
  const [distanceUnit, setDistanceUnit] = useState<'km' | 'mi'>('km');
  const [fuelUnit, setFuelUnit] = useState<'L' | 'gal'>('L');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const [distance, setDistance] = useState(isBike ? '245' : '420');
  const [odoStart, setOdoStart] = useState(isBike ? '12400' : '45200');
  const [odoEnd, setOdoEnd] = useState(isBike ? '12645' : '45620');
  const [fuelUsed, setFuelUsed] = useState(isBike ? '5' : '28');
  const [fuelPrice, setFuelPrice] = useState('102');
  const [dailyCommute, setDailyCommute] = useState(isBike ? '30' : '25');

  const loadExample = () => {
    setInputMode('distance');
    setDistanceUnit('km');
    setFuelUnit('L');
    setDistance(isBike ? '245' : '420');
    setOdoStart(isBike ? '12400' : '45200');
    setOdoEnd(isBike ? '12645' : '45620');
    setFuelUsed(isBike ? '5' : '28');
    setFuelPrice('102');
    setDailyCommute(isBike ? '30' : '25');
  };

  const reset = () => {
    setDistance('');
    setOdoStart('');
    setOdoEnd('');
    setFuelUsed('');
    setFuelPrice('');
    setDailyCommute('');
  };

  const result = useMemo(() => {
    const rawDist =
      inputMode === 'distance'
        ? parsePositive(distance)
        : parsePositive(odoEnd) - parsePositive(odoStart);
    const rawFuel = parsePositive(fuelUsed);
    const price = fuelPrice.trim() === '' ? 0 : parsePositive(fuelPrice);
    const commute = dailyCommute.trim() === '' ? 0 : parsePositive(dailyCommute);

    if (inputMode === 'odometer' && (Number.isNaN(parsePositive(odoStart)) || Number.isNaN(parsePositive(odoEnd)))) {
      return { ok: false as const, error: 'Enter valid starting and ending odometer readings.' };
    }
    if (!Number.isFinite(rawDist) || rawDist <= 0) {
      return {
        ok: false as const,
        error:
          inputMode === 'odometer'
            ? 'Ending odometer reading must be greater than starting odometer reading.'
            : 'Enter a valid distance greater than 0.',
      };
    }
    if (!Number.isFinite(rawFuel) || rawFuel <= 0) {
      return { ok: false as const, error: 'Enter a valid fuel quantity greater than 0.' };
    }
    if (price < 0 || Number.isNaN(price)) {
      return { ok: false as const, error: 'Fuel price cannot be negative.' };
    }
    if (commute < 0 || Number.isNaN(commute)) {
      return { ok: false as const, error: 'Daily commute distance cannot be negative.' };
    }

    const km = distanceUnit === 'km' ? rawDist : rawDist * 1.609344;
    const litres = fuelUnit === 'L' ? rawFuel : rawFuel * 3.785411784;
    const miles = km / 1.609344;
    const usGallons = litres / 3.785411784;
    const ukGallons = litres / 4.54609;

    const kmPerL = km / litres;
    const lPer100km = (litres / km) * 100;
    const mpgUS = miles / usGallons;
    const mpgUK = miles / ukGallons;

    const totalFuelCost = price > 0 ? rawFuel * price : 0;
    const costPerUnitDist = price > 0 ? totalFuelCost / rawDist : 0;
    const monthlyDist = commute * 30;
    const monthlyCost = price > 0 && monthlyDist > 0 ? monthlyDist * costPerUnitDist : 0;

    return {
      ok: true as const,
      rawDist,
      kmPerL,
      lPer100km,
      mpgUS,
      mpgUK,
      totalFuelCost,
      costPerUnitDist,
      monthlyCost,
      priceEntered: price > 0,
    };
  }, [inputMode, distance, odoStart, odoEnd, fuelUsed, fuelPrice, dailyCommute, distanceUnit, fuelUnit]);

  const copyText =
    result.ok
      ? `${isBike ? 'Bike' : 'Car'} Mileage Results (RajAutoBox.online)\nDistance: ${formatNum(result.rawDist)} ${distanceUnit}\nMileage: ${formatNum(result.kmPerL)} km/L | ${formatNum(result.mpgUS)} US MPG | ${formatNum(result.lPer100km)} L/100km${
          result.priceEntered
            ? `\nFuel Cost: ${formatMoney(result.totalFuelCost, currency)} (${formatMoney(result.costPerUnitDist, currency)}/${distanceUnit})`
            : ''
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
            onClick={() => setInputMode('distance')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              inputMode === 'distance'
                ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Trip Distance
          </button>
          <button
            type="button"
            onClick={() => setInputMode('odometer')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              inputMode === 'odometer'
                ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Odometer Start / End
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-0.5 border border-neutral-200 dark:border-neutral-800">
            {(['km', 'mi'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setDistanceUnit(u)}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                  distanceUnit === u ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717]' : 'text-neutral-500'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-0.5 border border-neutral-200 dark:border-neutral-800">
            {(['L', 'gal'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setFuelUnit(u)}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                  fuelUnit === u ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717]' : 'text-neutral-500'
                }`}
              >
                {u === 'L' ? 'Litres' : 'US Gal'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {inputMode === 'distance' ? (
          <FieldInput
            id="mileage-dist"
            label="Distance Driven"
            value={distance}
            onChange={setDistance}
            unit={distanceUnit}
            placeholder={isBike ? 'e.g. 245' : 'e.g. 420'}
          />
        ) : (
          <>
            <FieldInput
              id="odo-start"
              label="Starting Odometer"
              value={odoStart}
              onChange={setOdoStart}
              unit={distanceUnit}
            />
            <FieldInput
              id="odo-end"
              label="Ending Odometer"
              value={odoEnd}
              onChange={setOdoEnd}
              unit={distanceUnit}
            />
          </>
        )}
        <FieldInput
          id="mileage-fuel"
          label="Fuel Consumed"
          value={fuelUsed}
          onChange={setFuelUsed}
          unit={fuelUnit === 'L' ? 'Litres' : 'US Gal'}
          placeholder={isBike ? 'e.g. 5' : 'e.g. 28'}
        />
        <FieldInput
          id="mileage-price"
          label={`Fuel Price per ${fuelUnit === 'L' ? 'Litre' : 'Gallon'} (Optional)`}
          value={fuelPrice}
          onChange={setFuelPrice}
          unit={currency}
          placeholder="e.g. 102"
        />
        <FieldInput
          id="mileage-commute"
          label={`Daily Commute Distance (Optional)`}
          value={dailyCommute}
          onChange={setDailyCommute}
          unit={`${distanceUnit}/day`}
          placeholder="e.g. 30"
        />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label="Mileage (km/L)"
              value={`${formatNum(result.kmPerL)} km/L`}
              subtext={`Over ${formatNum(result.rawDist, 1)} ${distanceUnit}`}
            />
            <ResultCard
              label="Fuel Consumption"
              value={`${formatNum(result.lPer100km)} L/100km`}
              subtext="Lower is more efficient"
            />
            <ResultCard
              label="US MPG"
              value={`${formatNum(result.mpgUS)} MPG`}
              subtext={`UK Imperial: ${formatNum(result.mpgUK)} MPG`}
            />
            <ResultCard
              label={`Fuel Cost / ${distanceUnit}`}
              value={result.priceEntered ? formatMoney(result.costPerUnitDist, currency) : '—'}
              subtext={
                result.priceEntered
                  ? `Trip fuel: ${formatMoney(result.totalFuelCost, currency)}`
                  : 'Enter fuel price to view'
              }
            />
          </div>
          {result.monthlyCost > 0 && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#101114] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-neutral-600 dark:text-neutral-300">
                Estimated 30-day commute fuel budget ({formatNum(parsePositive(dailyCommute) * 30, 0)} {distanceUnit}):
              </span>
              <span className="font-display font-bold text-neutral-900 dark:text-white tabular-nums">
                {formatMoney(result.monthlyCost, currency)} / month
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 3. Fuel Cost Calculator
export function FuelCostCalculator() {
  const [mode, setMode] = useState<'quantity' | 'distance'>('quantity');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [unit, setUnit] = useState<'L' | 'gal'>('L');
  const [quantity, setQuantity] = useState('35');
  const [distance, setDistance] = useState('525');
  const [mileage, setMileage] = useState('15');
  const [fuelPrice, setFuelPrice] = useState('103.50');
  const [refillsPerMonth, setRefillsPerMonth] = useState('2');
  const [passengers, setPassengers] = useState('1');

  const loadExample = () => {
    setMode('quantity');
    setUnit('L');
    setQuantity('35');
    setDistance('525');
    setMileage('15');
    setFuelPrice('103.50');
    setRefillsPerMonth('2');
    setPassengers('1');
  };

  const reset = () => {
    setQuantity('');
    setDistance('');
    setMileage('');
    setFuelPrice('');
    setRefillsPerMonth('1');
    setPassengers('1');
  };

  const result = useMemo(() => {
    const price = parsePositive(fuelPrice);
    const refills = refillsPerMonth.trim() === '' ? 1 : parsePositive(refillsPerMonth);
    const ppl = passengers.trim() === '' ? 1 : Math.floor(parsePositive(passengers));

    if (!Number.isFinite(price) || price <= 0) {
      return { ok: false as const, error: 'Enter a valid fuel price greater than 0.' };
    }

    let fuelQty = 0;
    if (mode === 'quantity') {
      fuelQty = parsePositive(quantity);
      if (!Number.isFinite(fuelQty) || fuelQty <= 0) {
        return { ok: false as const, error: 'Enter a valid fuel quantity greater than 0.' };
      }
    } else {
      const d = parsePositive(distance);
      const m = parsePositive(mileage);
      if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(m) || m <= 0) {
        return { ok: false as const, error: 'Enter both a positive distance and positive mileage.' };
      }
      fuelQty = d / m;
    }

    if (!Number.isFinite(refills) || refills < 0) {
      return { ok: false as const, error: 'Refills per month cannot be negative.' };
    }
    const safePassengers = Number.isFinite(ppl) && ppl >= 1 ? ppl : 1;

    const totalCost = fuelQty * price;
    const perPerson = totalCost / safePassengers;
    const monthlyCost = totalCost * refills;
    const annualCost = monthlyCost * 12;

    return { ok: true as const, fuelQty, totalCost, perPerson, monthlyCost, annualCost, safePassengers };
  }, [mode, quantity, distance, mileage, fuelPrice, refillsPerMonth, passengers]);

  const copyText =
    result.ok
      ? `Fuel Cost Estimate (RajAutoBox.online)\nFuel Quantity: ${formatNum(result.fuelQty)} ${unit}\nTotal Fuel Cost: ${formatMoney(result.totalCost, currency)}\nMonthly Projection: ${formatMoney(result.monthlyCost, currency)}\nAnnual Projection: ${formatMoney(result.annualCost, currency)}`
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
            onClick={() => setMode('quantity')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              mode === 'quantity' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
            }`}
          >
            By Fuel Quantity
          </button>
          <button
            type="button"
            onClick={() => setMode('distance')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              mode === 'distance' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
            }`}
          >
            By Distance &amp; Mileage
          </button>
        </div>

        <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-0.5 border border-neutral-200 dark:border-neutral-800 text-xs">
          {(['L', 'gal'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                unit === u ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717]' : 'text-neutral-500'
              }`}
            >
              {u === 'L' ? 'Litres' : 'US Gallons'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {mode === 'quantity' ? (
          <FieldInput
            id="fc-qty"
            label="Fuel Quantity"
            value={quantity}
            onChange={setQuantity}
            unit={unit === 'L' ? 'L' : 'gal'}
          />
        ) : (
          <>
            <FieldInput
              id="fc-dist"
              label="Distance Driven"
              value={distance}
              onChange={setDistance}
              unit={unit === 'L' ? 'km' : 'mi'}
            />
            <FieldInput
              id="fc-mileage"
              label="Vehicle Mileage"
              value={mileage}
              onChange={setMileage}
              unit={unit === 'L' ? 'km/L' : 'MPG'}
            />
          </>
        )}
        <FieldInput
          id="fc-price"
          label={`Fuel Price per ${unit === 'L' ? 'Litre' : 'Gallon'}`}
          value={fuelPrice}
          onChange={setFuelPrice}
          unit={currency}
        />
        <FieldInput
          id="fc-refills"
          label="Refills per Month"
          value={refillsPerMonth}
          onChange={setRefillsPerMonth}
          unit="fills/mo"
        />
        <FieldInput
          id="fc-ppl"
          label="Split Among Passengers"
          value={passengers}
          onChange={setPassengers}
          min={1}
          step="1"
          unit="people"
        />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultCard
            accent
            label="Total Fuel Cost"
            value={formatMoney(result.totalCost, currency)}
            subtext={`${formatNum(result.fuelQty)} ${unit === 'L' ? 'Litres' : 'US Gal'}`}
          />
          <ResultCard
            label="Monthly Fuel Budget"
            value={formatMoney(result.monthlyCost, currency)}
            subtext={`${refillsPerMonth || '1'} fills/month`}
          />
          <ResultCard
            label="Annual Fuel Budget"
            value={formatMoney(result.annualCost, currency)}
            subtext="12-month projection"
          />
          <ResultCard
            label="Cost per Person"
            value={formatMoney(result.perPerson, currency)}
            subtext={`Split ${result.safePassengers} way${result.safePassengers > 1 ? 's' : ''}`}
          />
        </div>
      )}
    </div>
  );
}

// 4. Fuel Consumption Calculator
export function FuelConsumptionCalculator() {
  const [mode, setMode] = useState<'trip' | 'convert'>('trip');
  const [distance, setDistance] = useState('500');
  const [distUnit, setDistUnit] = useState<'km' | 'mi'>('km');
  const [fuelUsed, setFuelUsed] = useState('45');
  const [fuelUnit, setFuelUnit] = useState<'L' | 'gal'>('L');
  const [convertVal, setConvertVal] = useState('9.0');
  const [convertFrom, setConvertFrom] = useState<'l100' | 'kmpl' | 'mpgUS' | 'mpgUK'>('l100');

  const loadExample = () => {
    setMode('trip');
    setDistance('500');
    setDistUnit('km');
    setFuelUsed('45');
    setFuelUnit('L');
    setConvertVal('9.0');
  };

  const reset = () => {
    setDistance('');
    setFuelUsed('');
    setConvertVal('');
  };

  const result = useMemo(() => {
    let lPer100km = 0;

    if (mode === 'trip') {
      const d = parsePositive(distance);
      const f = parsePositive(fuelUsed);
      if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(f) || f <= 0) {
        return { ok: false as const, error: 'Enter both a positive distance and positive fuel amount.' };
      }
      const km = distUnit === 'km' ? d : d * 1.609344;
      const litres = fuelUnit === 'L' ? f : f * 3.785411784;
      lPer100km = (litres / km) * 100;
    } else {
      const v = parsePositive(convertVal);
      if (!Number.isFinite(v) || v <= 0) {
        return { ok: false as const, error: 'Enter a positive fuel economy or consumption value.' };
      }
      if (convertFrom === 'l100') lPer100km = v;
      else if (convertFrom === 'kmpl') lPer100km = 100 / v;
      else if (convertFrom === 'mpgUS') lPer100km = 235.214583 / v;
      else lPer100km = 282.480936 / v;
    }

    const kmPerL = 100 / lPer100km;
    const mpgUS = 235.214583 / lPer100km;
    const mpgUK = 282.480936 / lPer100km;
    const litresFor500km = lPer100km * 5;
    const litresFor1000km = lPer100km * 10;

    return { ok: true as const, lPer100km, kmPerL, mpgUS, mpgUK, litresFor500km, litresFor1000km };
  }, [mode, distance, distUnit, fuelUsed, fuelUnit, convertVal, convertFrom]);

  const copyText =
    result.ok
      ? `Fuel Consumption Summary (RajAutoBox.online)\nL/100km: ${formatNum(result.lPer100km)}\nkm/L: ${formatNum(result.kmPerL)}\nUS MPG: ${formatNum(result.mpgUS)}\nUK MPG: ${formatNum(result.mpgUK)}\nFuel for 1,000 km: ${formatNum(result.litresFor1000km)} L`
      : undefined;

  return (
    <div>
      <ActionToolbar onLoadExample={loadExample} onReset={reset} copyText={copyText} />

      <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-1 border border-neutral-200 dark:border-neutral-800 mb-5">
        <button
          type="button"
          onClick={() => setMode('trip')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            mode === 'trip' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
          }`}
        >
          From Distance &amp; Fuel
        </button>
        <button
          type="button"
          onClick={() => setMode('convert')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            mode === 'convert' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
          }`}
        >
          Direct Unit Converter
        </button>
      </div>

      {mode === 'trip' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="space-y-2">
            <FieldInput id="fcon-dist" label="Distance Travelled" value={distance} onChange={setDistance} unit={distUnit} />
            <div className="flex gap-1.5">
              {(['km', 'mi'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setDistUnit(u)}
                  className={`px-2.5 py-1 text-xs rounded-md font-semibold cursor-pointer ${
                    distUnit === u
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {u === 'km' ? 'Kilometres' : 'Miles'}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <FieldInput id="fcon-fuel" label="Fuel Consumed" value={fuelUsed} onChange={setFuelUsed} unit={fuelUnit} />
            <div className="flex gap-1.5">
              {(['L', 'gal'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setFuelUnit(u)}
                  className={`px-2.5 py-1 text-xs rounded-md font-semibold cursor-pointer ${
                    fuelUnit === u
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {u === 'L' ? 'Litres' : 'US Gallons'}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <FieldInput id="fcon-val" label="Known Value" value={convertVal} onChange={setConvertVal} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="fcon-unit" className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
              Input Unit
            </label>
            <select
              id="fcon-unit"
              value={convertFrom}
              onChange={(e) => setConvertFrom(e.target.value as typeof convertFrom)}
              className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white"
            >
              <option value="l100">L/100km (Litres per 100 km)</option>
              <option value="kmpl">km/L (Kilometres per Litre)</option>
              <option value="mpgUS">MPG (US Gallons)</option>
              <option value="mpgUK">MPG (UK Imperial Gallons)</option>
            </select>
          </div>
        </div>
      )}

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard accent label="L/100km" value={`${formatNum(result.lPer100km)} L`} subtext="Litres per 100 km" />
            <ResultCard label="km/L" value={`${formatNum(result.kmPerL)} km/L`} subtext="Metric fuel economy" />
            <ResultCard label="US MPG" value={`${formatNum(result.mpgUS)} MPG`} subtext="3.785 L / gallon" />
            <ResultCard label="UK Imperial MPG" value={`${formatNum(result.mpgUK)} MPG`} subtext="4.546 L / gallon" />
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#101114] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500 dark:text-neutral-400">Fuel needed for 500 km:</span>
              <span className="font-mono font-semibold tabular-nums text-neutral-900 dark:text-white">
                {formatNum(result.litresFor500km)} Litres
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 dark:text-neutral-400">Fuel needed for 1,000 km:</span>
              <span className="font-mono font-semibold tabular-nums text-neutral-900 dark:text-white">
                {formatNum(result.litresFor1000km)} Litres
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 5. Trip Fuel Cost Calculator
export function TripFuelCostCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [roundTrip, setRoundTrip] = useState(true);
  const [distanceUnit, setDistanceUnit] = useState<'km' | 'mi'>('km');
  const [distance, setDistance] = useState('320');
  const [mileage, setMileage] = useState('16');
  const [fuelPrice, setFuelPrice] = useState('102');
  const [tolls, setTolls] = useState('600');
  const [travelers, setTravelers] = useState('4');

  const loadExample = () => {
    setRoundTrip(true);
    setDistanceUnit('km');
    setDistance('320');
    setMileage('16');
    setFuelPrice('102');
    setTolls('600');
    setTravelers('4');
  };

  const reset = () => {
    setDistance('');
    setMileage('');
    setFuelPrice('');
    setTolls('0');
    setTravelers('1');
  };

  const result = useMemo(() => {
    const d = parsePositive(distance);
    const m = parsePositive(mileage);
    const p = parsePositive(fuelPrice);
    const t = tolls.trim() === '' ? 0 : parsePositive(tolls);
    const ppl = travelers.trim() === '' ? 1 : Math.floor(parsePositive(travelers));

    if (!Number.isFinite(d) || d <= 0) return { ok: false as const, error: 'Enter a valid trip distance greater than 0.' };
    if (!Number.isFinite(m) || m <= 0) return { ok: false as const, error: 'Enter a valid vehicle mileage greater than 0.' };
    if (!Number.isFinite(p) || p <= 0) return { ok: false as const, error: 'Enter a valid fuel price greater than 0.' };
    if (!Number.isFinite(t) || t < 0) return { ok: false as const, error: 'Tolls & parking cannot be negative.' };

    const totalDistance = roundTrip ? d * 2 : d;
    const fuelNeeded = totalDistance / m;
    const fuelCost = fuelNeeded * p;
    const totalTripCost = fuelCost + t;
    const safeTravelers = Number.isFinite(ppl) && ppl >= 1 ? ppl : 1;
    const perPerson = totalTripCost / safeTravelers;
    const costPerUnitDist = totalTripCost / totalDistance;

    return { ok: true as const, totalDistance, fuelNeeded, fuelCost, tollsAmount: t, totalTripCost, perPerson, costPerUnitDist, safeTravelers };
  }, [distance, mileage, fuelPrice, tolls, travelers, roundTrip]);

  const fuelUnitLabel = distanceUnit === 'km' ? 'Litres' : 'US Gal';
  const copyText =
    result.ok
      ? `Trip Fuel Plan (RajAutoBox.online)\nTotal Distance: ${formatNum(result.totalDistance, 1)} ${distanceUnit} (${roundTrip ? 'Round Trip' : 'One-Way'})\nFuel Needed: ${formatNum(result.fuelNeeded)} ${fuelUnitLabel}\nFuel Cost: ${formatMoney(result.fuelCost, currency)}\nTotal Trip Cost (incl. tolls): ${formatMoney(result.totalTripCost, currency)}\nCost per Person (${result.safeTravelers}): ${formatMoney(result.perPerson, currency)}`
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
            onClick={() => setRoundTrip(false)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              !roundTrip ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
            }`}
          >
            One-Way Trip
          </button>
          <button
            type="button"
            onClick={() => setRoundTrip(true)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
              roundTrip ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
            }`}
          >
            Round Trip (×2)
          </button>
        </div>

        <div className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-0.5 border border-neutral-200 dark:border-neutral-800 text-xs">
          {(['km', 'mi'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setDistanceUnit(u)}
              className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                distanceUnit === u ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717]' : 'text-neutral-500'
              }`}
            >
              {u === 'km' ? 'km & Litres' : 'Miles & Gal'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <FieldInput
          id="trip-dist"
          label="One-Way Distance"
          value={distance}
          onChange={setDistance}
          unit={distanceUnit}
        />
        <FieldInput
          id="trip-mileage"
          label="Vehicle Mileage"
          value={mileage}
          onChange={setMileage}
          unit={distanceUnit === 'km' ? 'km/L' : 'MPG'}
        />
        <FieldInput
          id="trip-price"
          label={`Fuel Price / ${distanceUnit === 'km' ? 'Litre' : 'Gallon'}`}
          value={fuelPrice}
          onChange={setFuelPrice}
          unit={currency}
        />
        <FieldInput
          id="trip-tolls"
          label="Tolls & Parking (Optional)"
          value={tolls}
          onChange={setTolls}
          unit={currency}
        />
        <FieldInput
          id="trip-ppl"
          label="Number of Travelers"
          value={travelers}
          onChange={setTravelers}
          min={1}
          step="1"
          unit="people"
        />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultCard
            accent
            label="Total Trip Cost"
            value={formatMoney(result.totalTripCost, currency)}
            subtext={`Fuel: ${formatMoney(result.fuelCost, currency)} + Tolls: ${formatMoney(result.tollsAmount, currency)}`}
          />
          <ResultCard
            label="Fuel Required"
            value={`${formatNum(result.fuelNeeded)} ${fuelUnitLabel}`}
            subtext={`Over ${formatNum(result.totalDistance, 1)} ${distanceUnit}`}
          />
          <ResultCard
            label="Cost per Person"
            value={formatMoney(result.perPerson, currency)}
            subtext={`Split among ${result.safeTravelers} traveler${result.safeTravelers > 1 ? 's' : ''}`}
          />
          <ResultCard
            label={`Total Cost / ${distanceUnit}`}
            value={formatMoney(result.costPerUnitDist, currency)}
            subtext="Fuel + tolls combined"
          />
        </div>
      )}
    </div>
  );
}
