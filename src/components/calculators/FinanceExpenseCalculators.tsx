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

export function computeEmi(principal: number, annualRatePct: number, totalMonths: number) {
  if (principal <= 0 || totalMonths <= 0) {
    return { emi: 0, totalPayable: 0, totalInterest: 0, yearlySchedule: [] };
  }
  const r = annualRatePct / 12 / 100;
  const emi =
    r === 0
      ? principal / totalMonths
      : (principal * r * Math.pow(1 + r, totalMonths)) / (Math.pow(1 + r, totalMonths) - 1);
  const totalPayable = emi * totalMonths;
  const totalInterest = Math.max(0, totalPayable - principal);

  const yearlySchedule: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
  let balance = principal;
  let yrPrincipal = 0;
  let yrInterest = 0;

  for (let m = 1; m <= totalMonths; m++) {
    const interest = balance * r;
    const principalComp = Math.min(balance, emi - interest);
    balance = Math.max(0, balance - principalComp);
    yrPrincipal += principalComp;
    yrInterest += interest;

    if (m % 12 === 0 || m === totalMonths) {
      yearlySchedule.push({
        year: Math.ceil(m / 12),
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        balance,
      });
      yrPrincipal = 0;
      yrInterest = 0;
    }
  }

  return { emi, totalPayable, totalInterest, yearlySchedule };
}

// 11 & 12. Car Loan EMI & Bike Loan EMI Calculator
export function VehicleLoanEmiCalculator({ mode }: { mode: 'car' | 'bike' }) {
  const isBike = mode === 'bike';
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>(isBike ? 'months' : 'years');
  const [vehiclePrice, setVehiclePrice] = useState(isBike ? '150000' : '1000000');
  const [downPayment, setDownPayment] = useState(isBike ? '30000' : '200000');
  const [interestRate, setInterestRate] = useState(isBike ? '11.5' : '9.2');
  const [tenure, setTenure] = useState(isBike ? '36' : '5');

  const loadExample = () => {
    setTenureUnit(isBike ? 'months' : 'years');
    setVehiclePrice(isBike ? '150000' : '1000000');
    setDownPayment(isBike ? '30000' : '200000');
    setInterestRate(isBike ? '11.5' : '9.2');
    setTenure(isBike ? '36' : '5');
  };

  const reset = () => {
    setVehiclePrice('');
    setDownPayment('0');
    setInterestRate('');
    setTenure(isBike ? '36' : '5');
  };

  const result = useMemo(() => {
    const price = parsePositive(vehiclePrice);
    const dp = downPayment.trim() === '' ? 0 : parsePositive(downPayment);
    const rate = parsePositive(interestRate);
    const ten = parsePositive(tenure);

    if (!Number.isFinite(price) || price <= 0) return { ok: false as const, error: 'Enter a valid vehicle price greater than 0.' };
    if (!Number.isFinite(dp) || dp < 0) return { ok: false as const, error: 'Down payment cannot be negative.' };
    if (dp >= price) return { ok: false as const, error: 'Down payment must be less than the vehicle price to finance a loan.' };
    if (!Number.isFinite(rate) || rate < 0 || rate > 50) return { ok: false as const, error: 'Enter an annual interest rate between 0% and 50%.' };
    if (!Number.isFinite(ten) || ten <= 0) return { ok: false as const, error: 'Enter a valid loan tenure greater than 0.' };

    const months = tenureUnit === 'years' ? Math.round(ten * 12) : Math.round(ten);
    if (months < 1 || months > 240) return { ok: false as const, error: 'Loan tenure must be between 1 and 240 months.' };

    const principal = price - dp;
    const calc = computeEmi(principal, rate, months);
    return { ok: true as const, principal, months, dp, ...calc };
  }, [vehiclePrice, downPayment, interestRate, tenure, tenureUnit]);

  const copyText =
    result.ok
      ? `${isBike ? 'Bike' : 'Car'} Loan EMI Summary — RajAutoBox.online\nLoan Principal: ${formatMoney(result.principal, currency, 0)}\nTenure: ${result.months} months @ ${interestRate}% p.a.\nMonthly EMI: ${formatMoney(result.emi, currency, 0)}\nTotal Interest: ${formatMoney(result.totalInterest, currency, 0)}\nTotal Payable: ${formatMoney(result.totalPayable, currency, 0)}`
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
        <FieldInput id="emi-price" label={`${isBike ? 'Bike' : 'Car'} On-Road Price`} value={vehiclePrice} onChange={setVehiclePrice} unit={currency} />
        <FieldInput id="emi-dp" label="Down Payment" value={downPayment} onChange={setDownPayment} unit={currency} />
        <FieldInput id="emi-rate" label="Annual Interest Rate" value={interestRate} onChange={setInterestRate} unit="% p.a." />
        <div className="space-y-1.5">
          <FieldInput
            id="emi-tenure"
            label={`Loan Tenure (${tenureUnit === 'years' ? 'Years' : 'Months'})`}
            value={tenure}
            onChange={setTenure}
            min={1}
            step="1"
            unit={tenureUnit === 'years' ? 'yrs' : 'mo'}
          />
          <div className="flex gap-1.5">
            {(['years', 'months'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => {
                  if (u !== tenureUnit) {
                    const curr = parsePositive(tenure);
                    if (Number.isFinite(curr) && curr > 0) {
                      setTenure(u === 'months' ? String(Math.round(curr * 12)) : String(Math.max(1, Math.round(curr / 12))));
                    }
                    setTenureUnit(u);
                  }
                }}
                className={`px-2.5 py-1 text-xs rounded-md font-semibold cursor-pointer ${
                  tenureUnit === u
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {u === 'years' ? 'Years' : 'Months'}
              </button>
            ))}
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
              label="Monthly EMI"
              value={formatMoney(result.emi, currency, 0)}
              subtext={`For ${result.months} monthly installments`}
            />
            <ResultCard
              label="Loan Principal"
              value={formatMoney(result.principal, currency, 0)}
              subtext={`After ${formatMoney(result.dp, currency, 0)} down payment`}
            />
            <ResultCard
              label="Total Interest Payable"
              value={formatMoney(result.totalInterest, currency, 0)}
              subtext={`${((result.totalInterest / result.totalPayable) * 100).toFixed(1)}% of total payable`}
            />
            <ResultCard
              label="Total Loan Payable"
              value={formatMoney(result.totalPayable, currency, 0)}
              subtext="Principal + Interest"
            />
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/70 dark:bg-[#101114]">
            <BreakdownBar
              items={[
                {
                  label: 'Loan Principal',
                  amountLabel: formatMoney(result.principal, currency, 0),
                  percent: (result.principal / result.totalPayable) * 100,
                  colorClass: 'bg-[#171717] dark:bg-neutral-200',
                },
                {
                  label: 'Total Interest',
                  amountLabel: formatMoney(result.totalInterest, currency, 0),
                  percent: (result.totalInterest / result.totalPayable) * 100,
                  colorClass: 'bg-[#DC2626]',
                },
              ]}
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50 dark:bg-[#101114] text-neutral-600 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Year</th>
                  <th className="px-4 py-2.5 font-semibold">Principal Paid</th>
                  <th className="px-4 py-2.5 font-semibold">Interest Paid</th>
                  <th className="px-4 py-2.5 font-semibold">Remaining Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/70 tabular-nums font-mono">
                {result.yearlySchedule.map((row) => (
                  <tr key={row.year}>
                    <td className="px-4 py-2.5 font-sans font-semibold text-neutral-900 dark:text-white">Year {row.year}</td>
                    <td className="px-4 py-2.5 text-neutral-700 dark:text-neutral-300">{formatMoney(row.principalPaid, currency, 0)}</td>
                    <td className="px-4 py-2.5 text-[#DC2626] dark:text-[#F87171]">{formatMoney(row.interestPaid, currency, 0)}</td>
                    <td className="px-4 py-2.5 font-semibold text-neutral-900 dark:text-white">{formatMoney(row.balance, currency, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <EstimateNotice text="EMI schedule uses standard monthly reducing-balance compounding. Check your lender sanction letter for processing fees or prepayment terms." />
        </div>
      )}
    </div>
  );
}

// 13. Vehicle Down Payment Calculator
export function VehicleDownPaymentCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [dpMode, setDpMode] = useState<'percent' | 'amount'>('percent');
  const [vehiclePrice, setVehiclePrice] = useState('1150000');
  const [dpPercent, setDpPercent] = useState('20');
  const [dpAmount, setDpAmount] = useState('230000');
  const [upfrontFees, setUpfrontFees] = useState('15000');
  const [interestRate, setInterestRate] = useState('9.0');
  const [tenureYears, setTenureYears] = useState('5');

  const loadExample = () => {
    setDpMode('percent');
    setVehiclePrice('1150000');
    setDpPercent('20');
    setDpAmount('230000');
    setUpfrontFees('15000');
    setInterestRate('9.0');
    setTenureYears('5');
  };

  const reset = () => {
    setVehiclePrice('');
    setDpPercent('20');
    setDpAmount('');
    setUpfrontFees('0');
    setInterestRate('9');
    setTenureYears('5');
  };

  const result = useMemo(() => {
    const price = parsePositive(vehiclePrice);
    const fees = upfrontFees.trim() === '' ? 0 : parsePositive(upfrontFees);
    const rate = interestRate.trim() === '' ? 0 : parsePositive(interestRate);
    const yrs = tenureYears.trim() === '' ? 5 : parsePositive(tenureYears);

    if (!Number.isFinite(price) || price <= 0) return { ok: false as const, error: 'Enter a valid vehicle on-road price.' };
    if (!Number.isFinite(fees) || fees < 0) return { ok: false as const, error: 'Upfront fees cannot be negative.' };

    let downCash = 0;
    let downPct = 0;

    if (dpMode === 'percent') {
      downPct = parsePositive(dpPercent);
      if (!Number.isFinite(downPct) || downPct < 0 || downPct > 100) {
        return { ok: false as const, error: 'Down payment percentage must be between 0% and 100%.' };
      }
      downCash = (price * downPct) / 100;
    } else {
      downCash = parsePositive(dpAmount);
      if (!Number.isFinite(downCash) || downCash < 0 || downCash > price) {
        return { ok: false as const, error: 'Down payment amount must be between 0 and the vehicle price.' };
      }
      downPct = (downCash / price) * 100;
    }

    const loanAmount = Math.max(0, price - downCash);
    const ltvPct = 100 - downPct;
    const totalUpfrontCash = downCash + fees;
    const emiPreview =
      loanAmount > 0 && Number.isFinite(rate) && rate >= 0 && Number.isFinite(yrs) && yrs > 0
        ? computeEmi(loanAmount, rate, Math.round(yrs * 12)).emi
        : 0;

    return { ok: true as const, downCash, downPct, loanAmount, ltvPct, totalUpfrontCash, emiPreview };
  }, [dpMode, vehiclePrice, dpPercent, dpAmount, upfrontFees, interestRate, tenureYears]);

  const copyText =
    result.ok
      ? `Vehicle Down Payment Plan — RajAutoBox.online\nDown Payment: ${formatMoney(result.downCash, currency, 0)} (${result.downPct.toFixed(1)}%)\nTotal Upfront Cash (incl. fees): ${formatMoney(result.totalUpfrontCash, currency, 0)}\nLoan Amount Needed: ${formatMoney(result.loanAmount, currency, 0)} (${result.ltvPct.toFixed(1)}% LTV)\nEstimated EMI: ${formatMoney(result.emiPreview, currency, 0)}/mo`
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
          onClick={() => setDpMode('percent')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            dpMode === 'percent' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
          }`}
        >
          By Percentage (%)
        </button>
        <button
          type="button"
          onClick={() => setDpMode('amount')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
            dpMode === 'amount' ? 'bg-white dark:bg-[#181A1F] text-neutral-900 dark:text-white shadow-xs' : 'text-neutral-500'
          }`}
        >
          By Fixed Cash Amount
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <FieldInput id="dp-price" label="Vehicle On-Road Price" value={vehiclePrice} onChange={setVehiclePrice} unit={currency} />
        {dpMode === 'percent' ? (
          <FieldInput id="dp-pct" label="Down Payment Percentage" value={dpPercent} onChange={setDpPercent} unit="%" />
        ) : (
          <FieldInput id="dp-amt" label="Down Payment Cash Amount" value={dpAmount} onChange={setDpAmount} unit={currency} />
        )}
        <FieldInput id="dp-fees" label="Upfront Fees / Accessories (Optional)" value={upfrontFees} onChange={setUpfrontFees} unit={currency} />
        <FieldInput id="dp-rate" label="Expected Loan Rate (Optional)" value={interestRate} onChange={setInterestRate} unit="% p.a." />
        <FieldInput id="dp-yrs" label="Loan Duration (Optional)" value={tenureYears} onChange={setTenureYears} min={1} step="1" unit="years" />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultCard
            accent
            label="Total Upfront Cash Needed"
            value={formatMoney(result.totalUpfrontCash, currency, 0)}
            subtext={`Down payment: ${formatMoney(result.downCash, currency, 0)} (${result.downPct.toFixed(1)}%)`}
          />
          <ResultCard
            label="Loan Principal Required"
            value={formatMoney(result.loanAmount, currency, 0)}
            subtext={`Loan-to-Value (LTV): ${result.ltvPct.toFixed(1)}%`}
          />
          <ResultCard
            label="Estimated Monthly EMI"
            value={result.loanAmount > 0 ? formatMoney(result.emiPreview, currency, 0) : formatMoney(0, currency, 0)}
            subtext={result.loanAmount > 0 ? `@ ${interestRate}% for ${tenureYears} yrs` : 'Paid in full'}
          />
          <ResultCard
            label="Equity Cushion"
            value={`${result.downPct.toFixed(1)}%`}
            subtext={result.downPct >= 20 ? 'Healthy 20%+ upfront cushion' : 'Consider 20%+ to reduce interest'}
          />
        </div>
      )}
    </div>
  );
}

// 14. Vehicle Insurance Cost Estimator
export function VehicleInsuranceEstimator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [idv, setIdv] = useState('700000');
  const [odRate, setOdRate] = useState('2.4');
  const [thirdParty, setThirdParty] = useState('3416');
  const [addons, setAddons] = useState('4500');
  const [ncbPct, setNcbPct] = useState('25');
  const [taxRate, setTaxRate] = useState('18');

  const loadExample = () => {
    setIdv('700000');
    setOdRate('2.4');
    setThirdParty('3416');
    setAddons('4500');
    setNcbPct('25');
    setTaxRate('18');
  };

  const reset = () => {
    setIdv('');
    setOdRate('');
    setThirdParty('0');
    setAddons('0');
    setNcbPct('0');
    setTaxRate('18');
  };

  const result = useMemo(() => {
    const idvVal = parsePositive(idv);
    const odPct = parsePositive(odRate);
    const tp = thirdParty.trim() === '' ? 0 : parsePositive(thirdParty);
    const add = addons.trim() === '' ? 0 : parsePositive(addons);
    const ncb = parsePositive(ncbPct);
    const tax = taxRate.trim() === '' ? 0 : parsePositive(taxRate);

    if (!Number.isFinite(idvVal) || idvVal <= 0) return { ok: false as const, error: 'Enter a valid Insured Declared Value (IDV) greater than 0.' };
    if (!Number.isFinite(odPct) || odPct < 0 || odPct > 25) return { ok: false as const, error: 'Enter a valid Own-Damage rate between 0% and 25%.' };
    if ([tp, add, ncb, tax].some((n) => !Number.isFinite(n) || n < 0)) {
      return { ok: false as const, error: 'Premium components and tax rate cannot be negative.' };
    }

    const baseOD = (idvVal * odPct) / 100;
    const ncbDiscount = (baseOD * ncb) / 100;
    const netOD = Math.max(0, baseOD - ncbDiscount);
    const netPremium = netOD + tp + add;
    const taxAmount = (netPremium * tax) / 100;
    const totalEstimated = netPremium + taxAmount;

    return { ok: true as const, baseOD, ncbDiscount, netOD, tp, add, netPremium, taxAmount, totalEstimated };
  }, [idv, odRate, thirdParty, addons, ncbPct, taxRate]);

  const copyText =
    result.ok
      ? `Motor Insurance Cost Estimate (Planning Estimate) — RajAutoBox.online\nBase Own Damage: ${formatMoney(result.baseOD, currency, 0)}\nNCB Savings (${ncbPct}%): -${formatMoney(result.ncbDiscount, currency, 0)}\nNet Premium (OD + TP + Add-ons): ${formatMoney(result.netPremium, currency, 0)}\nTax (${taxRate}%): ${formatMoney(result.taxAmount, currency, 0)}\nEstimated Total Annual Premium: ${formatMoney(result.totalEstimated, currency, 0)}`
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
        <FieldInput id="ins-idv" label="Vehicle IDV (Insured Value)" value={idv} onChange={setIdv} unit={currency} />
        <FieldInput
          id="ins-od"
          label="Own-Damage (OD) Rate"
          value={odRate}
          onChange={setOdRate}
          unit="% of IDV"
          helper="Enter your quote or assumed OD rate"
        />
        <FieldInput id="ins-tp" label="Third-Party Cover Premium" value={thirdParty} onChange={setThirdParty} unit={currency} />
        <FieldInput id="ins-add" label="Add-On Covers (Zero Dep, RSA, etc.)" value={addons} onChange={setAddons} unit={currency} />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="ins-ncb" className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
            No Claim Bonus (NCB)
          </label>
          <select
            id="ins-ncb"
            value={ncbPct}
            onChange={(e) => setNcbPct(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white"
          >
            <option value="0">0% (New / Recent Claim)</option>
            <option value="20">20% (1 Claim-Free Year)</option>
            <option value="25">25% (2 Claim-Free Years)</option>
            <option value="35">35% (3 Claim-Free Years)</option>
            <option value="45">45% (4 Claim-Free Years)</option>
            <option value="50">50% (5+ Claim-Free Years)</option>
          </select>
        </div>

        <FieldInput id="ins-tax" label="GST / Applicable Insurance Tax" value={taxRate} onChange={setTaxRate} unit="%" />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label="Estimated Annual Premium"
              value={formatMoney(result.totalEstimated, currency, 0)}
              subtext={`${formatMoney(result.totalEstimated / 12, currency, 0)} / month equivalent`}
            />
            <ResultCard
              label="Net Own-Damage"
              value={formatMoney(result.netOD, currency, 0)}
              subtext={`Base ${formatMoney(result.baseOD, currency, 0)}`}
            />
            <ResultCard
              label={`NCB Savings (${ncbPct}%)`}
              value={`−${formatMoney(result.ncbDiscount, currency, 0)}`}
              subtext="Applied to OD component only"
            />
            <ResultCard
              label={`Tax (${taxRate}%)`}
              value={formatMoney(result.taxAmount, currency, 0)}
              subtext={`On net ${formatMoney(result.netPremium, currency, 0)}`}
            />
          </div>
          <EstimateNotice text="This estimator computes policy math strictly from your entered rates and add-ons. It does not pull live insurer tariffs or serve as an official insurance quotation." />
        </div>
      )}
    </div>
  );
}

// 15. Vehicle Running Cost Calculator
export function VehicleRunningCostCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [monthlyKm, setMonthlyKm] = useState('1000');
  const [mileage, setMileage] = useState('15');
  const [fuelPrice, setFuelPrice] = useState('102');
  const [annualMaint, setAnnualMaint] = useState('12000');
  const [annualIns, setAnnualIns] = useState('24000');
  const [monthlyParkingTolls, setMonthlyParkingTolls] = useState('1500');
  const [monthlyEmi, setMonthlyEmi] = useState('0');

  const loadExample = () => {
    setMonthlyKm('1000');
    setMileage('15');
    setFuelPrice('102');
    setAnnualMaint('12000');
    setAnnualIns('24000');
    setMonthlyParkingTolls('1500');
    setMonthlyEmi('0');
  };

  const reset = () => {
    setMonthlyKm('');
    setMileage('');
    setFuelPrice('');
    setAnnualMaint('0');
    setAnnualIns('0');
    setMonthlyParkingTolls('0');
    setMonthlyEmi('0');
  };

  const result = useMemo(() => {
    const km = parsePositive(monthlyKm);
    const mil = parsePositive(mileage);
    const fp = parsePositive(fuelPrice);
    const maintYr = annualMaint.trim() === '' ? 0 : parsePositive(annualMaint);
    const insYr = annualIns.trim() === '' ? 0 : parsePositive(annualIns);
    const park = monthlyParkingTolls.trim() === '' ? 0 : parsePositive(monthlyParkingTolls);
    const emi = monthlyEmi.trim() === '' ? 0 : parsePositive(monthlyEmi);

    if (!Number.isFinite(km) || km <= 0) return { ok: false as const, error: 'Enter a valid monthly distance greater than 0.' };
    if (!Number.isFinite(mil) || mil <= 0) return { ok: false as const, error: 'Enter a valid vehicle mileage greater than 0.' };
    if (!Number.isFinite(fp) || fp < 0) return { ok: false as const, error: 'Fuel price cannot be negative.' };
    if ([maintYr, insYr, park, emi].some((n) => !Number.isFinite(n) || n < 0)) {
      return { ok: false as const, error: 'Expense inputs cannot be negative.' };
    }

    const monthlyFuel = (km / mil) * fp;
    const monthlyMaint = maintYr / 12;
    const monthlyIns = insYr / 12;
    const totalMonthly = monthlyFuel + monthlyMaint + monthlyIns + park + emi;
    const totalAnnual = totalMonthly * 12;
    const dailyCost = totalMonthly / 30;
    const costPerKm = totalMonthly / km;

    return {
      ok: true as const,
      monthlyFuel,
      monthlyMaint,
      monthlyIns,
      park,
      emi,
      totalMonthly,
      totalAnnual,
      dailyCost,
      costPerKm,
    };
  }, [monthlyKm, mileage, fuelPrice, annualMaint, annualIns, monthlyParkingTolls, monthlyEmi]);

  const copyText =
    result.ok
      ? `Vehicle Running Cost — RajAutoBox.online\nMonthly Total: ${formatMoney(result.totalMonthly, currency, 0)}\nAnnual Total: ${formatMoney(result.totalAnnual, currency, 0)}\nDaily Average: ${formatMoney(result.dailyCost, currency)}\nRunning Cost per km: ${formatMoney(result.costPerKm, currency)}/km`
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
        <FieldInput id="run-km" label="Monthly Distance" value={monthlyKm} onChange={setMonthlyKm} unit="km/mo" />
        <FieldInput id="run-mil" label="Vehicle Mileage" value={mileage} onChange={setMileage} unit="km/L" />
        <FieldInput id="run-fp" label="Fuel Price per Litre" value={fuelPrice} onChange={setFuelPrice} unit={currency} />
        <FieldInput id="run-maint" label="Annual Maintenance" value={annualMaint} onChange={setAnnualMaint} unit={`${currency}/yr`} />
        <FieldInput id="run-ins" label="Annual Insurance" value={annualIns} onChange={setAnnualIns} unit={`${currency}/yr`} />
        <FieldInput id="run-park" label="Monthly Parking & Tolls" value={monthlyParkingTolls} onChange={setMonthlyParkingTolls} unit={`${currency}/mo`} />
        <FieldInput id="run-emi" label="Monthly Loan EMI (Optional)" value={monthlyEmi} onChange={setMonthlyEmi} unit={`${currency}/mo`} />
      </div>

      {!result.ok ? (
        <ValidationAlert message={result.error} />
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultCard
              accent
              label="Running Cost / km"
              value={`${formatMoney(result.costPerKm, currency)}/km`}
              subtext={`Over ${formatNum(parsePositive(monthlyKm), 0)} km/month`}
            />
            <ResultCard
              label="Monthly Running Cost"
              value={formatMoney(result.totalMonthly, currency, 0)}
              subtext={`Daily avg: ${formatMoney(result.dailyCost, currency)}`}
            />
            <ResultCard
              label="Annual Running Cost"
              value={formatMoney(result.totalAnnual, currency, 0)}
              subtext="12-month operating outlay"
            />
            <ResultCard
              label="Monthly Fuel Share"
              value={formatMoney(result.monthlyFuel, currency, 0)}
              subtext={`${((result.monthlyFuel / result.totalMonthly) * 100).toFixed(1)}% of monthly spend`}
            />
          </div>

          {result.totalMonthly > 0 && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/70 dark:bg-[#101114]">
              <BreakdownBar
                items={[
                  {
                    label: 'Fuel (Monthly)',
                    amountLabel: formatMoney(result.monthlyFuel, currency, 0),
                    percent: (result.monthlyFuel / result.totalMonthly) * 100,
                    colorClass: 'bg-[#DC2626]',
                  },
                  {
                    label: 'Insurance (Monthly share)',
                    amountLabel: formatMoney(result.monthlyIns, currency, 0),
                    percent: (result.monthlyIns / result.totalMonthly) * 100,
                    colorClass: 'bg-[#F97316]',
                  },
                  {
                    label: 'Maintenance (Monthly share)',
                    amountLabel: formatMoney(result.monthlyMaint, currency, 0),
                    percent: (result.monthlyMaint / result.totalMonthly) * 100,
                    colorClass: 'bg-[#171717] dark:bg-neutral-300',
                  },
                  {
                    label: 'Parking & Tolls',
                    amountLabel: formatMoney(result.park, currency, 0),
                    percent: (result.park / result.totalMonthly) * 100,
                    colorClass: 'bg-[#64748B]',
                  },
                  ...(result.emi > 0
                    ? [
                        {
                          label: 'Loan EMI',
                          amountLabel: formatMoney(result.emi, currency, 0),
                          percent: (result.emi / result.totalMonthly) * 100,
                          colorClass: 'bg-[#94A3B8]',
                        },
                      ]
                    : []),
                ]}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
