"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, TrendingUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

type Currency = "USD" | "PKR" | "SAR" | "GBP";

const CURRENCIES: Record<Currency, { symbol: string; invest: number; aov: number; hourly: number }> = {
  USD: { symbol: "$", invest: 4500, aov: 420, hourly: 28 },
  PKR: { symbol: "PKR ", invest: 450000, aov: 32000, hourly: 2200 },
  SAR: { symbol: "SAR ", invest: 15000, aov: 1200, hourly: 95 },
  GBP: { symbol: "£", invest: 3800, aov: 360, hourly: 26 },
};

const inputCls =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-sky-400";

function fmtMoney(n: number, cur: Currency) {
  const rounded = Math.round(n);
  return `${CURRENCIES[cur].symbol}${rounded.toLocaleString("en-US")}`;
}

export default function RoiCalculatorClient() {
  const [mode, setMode] = useState<"website" | "automation">("website");
  const [currency, setCurrency] = useState<Currency>("USD");

  // Shared investment
  const [investment, setInvestment] = useState(CURRENCIES.USD.invest);

  // Website CRO / SEO inputs
  const [monthlyVisitors, setMonthlyVisitors] = useState(3200);
  const [currentRate, setCurrentRate] = useState(1.2);
  const [targetRate, setTargetRate] = useState(2.3);
  const [orderValue, setOrderValue] = useState(CURRENCIES.USD.aov);
  const [grossMarginPct, setGrossMarginPct] = useState(55);

  // Automation inputs
  const [hoursSavedPerWeek, setHoursSavedPerWeek] = useState(14);
  const [hourlyCost, setHourlyCost] = useState(CURRENCIES.USD.hourly);
  const [extraDealsPerMonth, setExtraDealsPerMonth] = useState(3);
  const [dealProfit, setDealProfit] = useState(260);

  const [copied, setCopied] = useState(false);

  const changeCurrency = (next: Currency) => {
    setCurrency(next);
    setInvestment(CURRENCIES[next].invest);
    setOrderValue(CURRENCIES[next].aov);
    setHourlyCost(CURRENCIES[next].hourly);
    setDealProfit(Math.round(CURRENCIES[next].aov * 0.55));
  };

  const calc = useMemo(() => {
    const safeInv = Math.max(1, Number(investment) || 0);
    let monthlyGain = 0;
    let headlineMetric = "";

    if (mode === "website") {
      const currLeads = monthlyVisitors * (currentRate / 100);
      const nextLeads = monthlyVisitors * (targetRate / 100);
      const deltaLeads = Math.max(0, nextLeads - currLeads);
      monthlyGain = deltaLeads * orderValue * (grossMarginPct / 100);
      headlineMetric = `+${deltaLeads.toFixed(1)} incremental conversions / mo`;
    } else {
      const laborSavings = hoursSavedPerWeek * 4.33 * hourlyCost;
      const fasterFollowUpGain = extraDealsPerMonth * dealProfit;
      monthlyGain = Math.max(0, laborSavings + fasterFollowUpGain);
      headlineMetric = `${Math.round(hoursSavedPerWeek * 4.33)} staff hours freed / mo`;
    }

    const annualGain = monthlyGain * 12;
    const net12 = annualGain - safeInv;
    const roiPct = (net12 / safeInv) * 100;
    const paybackMonths = monthlyGain > 0 ? safeInv / monthlyGain : Infinity;

    const months = Array.from({ length: 12 }, (_, idx) => {
      const m = idx + 1;
      return { m, cumulativeNet: monthlyGain * m - safeInv };
    });

    return { monthlyGain, annualGain, net12, roiPct, paybackMonths, headlineMetric, months, safeInv };
  }, [
    mode,
    investment,
    monthlyVisitors,
    currentRate,
    targetRate,
    orderValue,
    grossMarginPct,
    hoursSavedPerWeek,
    hourlyCost,
    extraDealsPerMonth,
    dealProfit,
  ]);

  const summaryText = `Devntom ${mode === "website" ? "Website ROI" : "Automation ROI"} estimate (${currency}): Investment ${fmtMoney(calc.safeInv, currency)} | Monthly net gain ${fmtMoney(calc.monthlyGain, currency)} | Break-even ${Number.isFinite(calc.paybackMonths) ? `${calc.paybackMonths.toFixed(1)} months` : "N/A"} | 12-month ROI ${Math.round(calc.roiPct)}%.`;
  const waHref = `https://wa.me/923256036838?text=${encodeURIComponent(`Hi Devntom Solutions, I modeled our ROI: ${summaryText} Can we scope this project?`)}`;

  const copySummary = async () => {
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  // Chart scale
  const maxAbs = Math.max(
    1,
    ...calc.months.map((pt) => Math.abs(pt.cumulativeNet)),
    calc.safeInv
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
      {/* Mode & Currency Switcher */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("website")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              mode === "website" ? "bg-blue-600 text-white" : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            Website &amp; CRO ROI
          </button>
          <button
            type="button"
            onClick={() => setMode("automation")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              mode === "automation" ? "bg-blue-600 text-white" : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            Software &amp; AI Automation ROI
          </button>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
          {(["USD", "PKR", "SAR", "GBP"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => changeCurrency(c)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                currency === c ? "bg-white text-[#0B1F3B]" : "text-slate-300 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-4 lg:col-span-5">
          <label className="block text-sm text-slate-200">
            Estimated project investment ({currency})
            <input
              type="number"
              min={1}
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className={inputCls}
            />
          </label>

          {mode === "website" ? (
            <>
              <label className="block text-sm text-slate-200">
                Monthly website visitors
                <input
                  type="number"
                  min={0}
                  value={monthlyVisitors}
                  onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
                  className={inputCls}
                />
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="block text-sm text-slate-200">
                  Current conv. rate (%)
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    value={currentRate}
                    onChange={(e) => setCurrentRate(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
                <label className="block text-sm text-slate-200">
                  Target conv. rate (%)
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    value={targetRate}
                    onChange={(e) => setTargetRate(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <label className="block text-sm text-slate-200">
                  Avg order / deal ({currency})
                  <input
                    type="number"
                    min={0}
                    value={orderValue}
                    onChange={(e) => setOrderValue(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
                <label className="block text-sm text-slate-200">
                  Gross margin (%)
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={grossMarginPct}
                    onChange={(e) => setGrossMarginPct(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                <label className="block text-sm text-slate-200">
                  Manual hours saved / wk
                  <input
                    type="number"
                    min={0}
                    value={hoursSavedPerWeek}
                    onChange={(e) => setHoursSavedPerWeek(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
                <label className="block text-sm text-slate-200">
                  Blended hourly cost ({currency})
                  <input
                    type="number"
                    min={0}
                    value={hourlyCost}
                    onChange={(e) => setHourlyCost(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <label className="block text-sm text-slate-200">
                  Extra deals won / mo
                  <input
                    type="number"
                    min={0}
                    value={extraDealsPerMonth}
                    onChange={(e) => setExtraDealsPerMonth(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
                <label className="block text-sm text-slate-200">
                  Profit per deal ({currency})
                  <input
                    type="number"
                    min={0}
                    value={dealProfit}
                    onChange={(e) => setDealProfit(Number(e.target.value))}
                    className={inputCls}
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {/* Outputs + 12-Month Payback Chart */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#02050B]/70 p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                <TrendingUp size={14} aria-hidden="true" />
                Projected 12-month impact
              </p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                {calc.headlineMetric}
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">Break-even payback</p>
                <p className="mt-1 text-2xl font-black text-white">
                  {Number.isFinite(calc.paybackMonths) ? `${calc.paybackMonths.toFixed(1)} mo` : "—"}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">Monthly net gain</p>
                <p className="mt-1 text-2xl font-black text-emerald-300">
                  {fmtMoney(calc.monthlyGain, currency)}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">12-month ROI</p>
                <p className={`mt-1 text-2xl font-black ${calc.roiPct >= 0 ? "text-sky-300" : "text-amber-300"}`}>
                  {calc.roiPct >= 0 ? "+" : ""}{Math.round(calc.roiPct)}%
                </p>
              </div>
            </div>

            {/* 12-month Cumulative Net Bars */}
            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                <span>12-month cumulative net cashflow</span>
                <span>Year-1 net: <strong className="text-white">{fmtMoney(calc.net12, currency)}</strong></span>
              </div>
              <div className="grid h-28 grid-cols-12 items-end gap-1.5">
                {calc.months.map((pt) => {
                  const pct = Math.max(8, Math.round((Math.abs(pt.cumulativeNet) / maxAbs) * 100));
                  const positive = pt.cumulativeNet >= 0;
                  return (
                    <div key={pt.m} className="flex h-full flex-col items-center justify-end gap-1">
                      <div
                        title={`Month ${pt.m}: ${fmtMoney(pt.cumulativeNet, currency)}`}
                        className={`w-full rounded-t-sm transition-all ${
                          positive ? "bg-emerald-400/85" : "bg-sky-500/45"
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                      <span className="text-[10px] text-slate-400">M{pt.m}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#10B981] px-5 py-2.5 text-xs font-bold text-[#02050B] transition hover:bg-[#34D399]"
            >
              <FaWhatsapp size={15} aria-hidden="true" />
              Discuss this ROI on WhatsApp
            </a>
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
            >
              Get a fixed quote <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              {copied ? "Copied!" : "Copy summary"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
