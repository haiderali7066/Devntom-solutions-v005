"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Percent } from "lucide-react";

type Currency = "USD" | "PKR" | "SAR" | "GBP";

const SYM: Record<Currency, string> = {
  USD: "$",
  PKR: "PKR ",
  SAR: "SAR ",
  GBP: "£",
};

const TAX_PRESETS = [
  { label: "No tax (0%)", rate: 0 },
  { label: "UAE VAT (5%)", rate: 5 },
  { label: "Saudi VAT (15%)", rate: 15 },
  { label: "Pakistan Services (16%)", rate: 16 },
  { label: "Pakistan GST (18%)", rate: 18 },
  { label: "UK VAT (20%)", rate: 20 },
] as const;

const inputCls =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-sky-400";

function fmt(n: number, cur: Currency) {
  return `${SYM[cur]}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function MarginCalculatorClient() {
  const [mode, setMode] = useState<"fromMargin" | "fromPrice">("fromMargin");
  const [currency, setCurrency] = useState<Currency>("SAR");
  const [cost, setCost] = useState(600);
  const [targetMargin, setTargetMargin] = useState(40);
  const [manualPrice, setManualPrice] = useState(1000);
  const [discountPct, setDiscountPct] = useState(0);
  const [taxPct, setTaxPct] = useState(15);
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const unitCost = Math.max(0, Number(cost) || 0);
    const q = Math.max(1, Math.round(Number(qty) || 1));
    const disc = Math.min(99, Math.max(0, Number(discountPct) || 0));
    const tax = Math.max(0, Number(taxPct) || 0);

    let listNet = 0;
    if (mode === "fromMargin") {
      const m = Math.min(95, Math.max(0, Number(targetMargin) || 0)) / 100;
      listNet = m < 1 ? unitCost / (1 - m) : unitCost;
    } else {
      listNet = Math.max(0, Number(manualPrice) || 0);
    }

    const discountedUnitNet = listNet * (1 - disc / 100);
    const unitProfit = discountedUnitNet - unitCost;
    const actualMarginPct = discountedUnitNet > 0 ? (unitProfit / discountedUnitNet) * 100 : 0;
    const markupPct = unitCost > 0 ? (unitProfit / unitCost) * 100 : 0;

    const totalCost = unitCost * q;
    const totalNet = discountedUnitNet * q;
    const totalProfit = unitProfit * q;
    const totalTax = totalNet * (tax / 100);
    const grandTotal = totalNet + totalTax;

    const costShare = grandTotal > 0 ? Math.max(0, Math.min(100, (totalCost / grandTotal) * 100)) : 0;
    const profitShare = grandTotal > 0 ? Math.max(0, Math.min(100, (Math.max(0, totalProfit) / grandTotal) * 100)) : 0;
    const taxShare = grandTotal > 0 ? Math.max(0, Math.min(100, (totalTax / grandTotal) * 100)) : 0;

    return {
      listNet,
      discountedUnitNet,
      unitProfit,
      actualMarginPct,
      markupPct,
      totalCost,
      totalNet,
      totalProfit,
      totalTax,
      grandTotal,
      costShare,
      profitShare,
      taxShare,
      q,
      tax,
      disc,
    };
  }, [mode, cost, targetMargin, manualPrice, discountPct, taxPct, qty]);

  const quoteSummary = `Quote Summary (${currency}, Qty ${calc.q}): Net Subtotal ${fmt(calc.totalNet, currency)} | Tax (${calc.tax}%) ${fmt(calc.totalTax, currency)} | Invoice Total ${fmt(calc.grandTotal, currency)} | Profit ${fmt(calc.totalProfit, currency)} (${calc.actualMarginPct.toFixed(1)}% margin / ${calc.markupPct.toFixed(1)}% markup).`;

  const copyQuote = async () => {
    await navigator.clipboard.writeText(quoteSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("fromMargin")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              mode === "fromMargin" ? "bg-blue-600 text-white" : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            Solve Selling Price from Target Margin
          </button>
          <button
            type="button"
            onClick={() => setMode("fromPrice")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              mode === "fromPrice" ? "bg-blue-600 text-white" : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            Check Margin from Selling Price
          </button>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
          {(["SAR", "PKR", "GBP", "USD"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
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
        <div className="space-y-4 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm text-slate-200">
              Unit cost ({currency})
              <input
                type="number"
                min={0}
                step="any"
                value={cost}
                onChange={(e) => setCost(Number(e.target.value))}
                className={inputCls}
              />
            </label>

            {mode === "fromMargin" ? (
              <label className="block text-sm text-slate-200">
                Target margin (%)
                <input
                  type="number"
                  min={0}
                  max={95}
                  step="0.5"
                  value={targetMargin}
                  onChange={(e) => setTargetMargin(Number(e.target.value))}
                  className={inputCls}
                />
              </label>
            ) : (
              <label className="block text-sm text-slate-200">
                Selling price ex. tax ({currency})
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={manualPrice}
                  onChange={(e) => setManualPrice(Number(e.target.value))}
                  className={inputCls}
                />
              </label>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <label className="block text-sm text-slate-200">
              Quantity
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className={inputCls}
              />
            </label>
            <label className="block text-sm text-slate-200">
              Discount (%)
              <input
                type="number"
                min={0}
                max={99}
                step="0.5"
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value))}
                className={inputCls}
              />
            </label>
            <label className="block text-sm text-slate-200">
              VAT / GST (%)
              <input
                type="number"
                min={0}
                max={100}
                step="0.5"
                value={taxPct}
                onChange={(e) => setTaxPct(Number(e.target.value))}
                className={inputCls}
              />
            </label>
          </div>

          <div>
            <p className="text-xs text-slate-400">Quick regional tax presets</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TAX_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setTaxPct(p.rate)}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    taxPct === p.rate
                      ? "border-sky-400 bg-sky-500/20 text-sky-200"
                      : "border-white/15 bg-white/5 text-slate-300 hover:border-white/35"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#02050B]/70 p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                <Percent size={14} aria-hidden="true" />
                Unit &amp; invoice breakdown
              </p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  calc.actualMarginPct >= 25
                    ? "bg-emerald-500/20 text-emerald-300"
                    : calc.actualMarginPct > 0
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-rose-500/20 text-rose-300"
                }`}
              >
                {calc.actualMarginPct.toFixed(1)}% gross margin · {calc.markupPct.toFixed(1)}% markup
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">Net subtotal ({calc.q}x)</p>
                <p className="mt-1 text-xl font-black text-white">{fmt(calc.totalNet, currency)}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">Gross profit</p>
                <p className={`mt-1 text-xl font-black ${calc.totalProfit >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                  {fmt(calc.totalProfit, currency)}
                </p>
              </div>
              <div className="rounded-xl border border-sky-400/30 bg-blue-600/20 p-4">
                <p className="text-xs text-sky-200">Invoice total incl. {calc.tax}% tax</p>
                <p className="mt-1 text-xl font-black text-white">{fmt(calc.grandTotal, currency)}</p>
              </div>
            </div>

            {/* Stacked visual bar */}
            <div className="mt-6">
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                <div className="bg-slate-400" style={{ width: `${calc.costShare}%` }} title="Cost" />
                <div className="bg-emerald-400" style={{ width: `${calc.profitShare}%` }} title="Profit" />
                <div className="bg-sky-400" style={{ width: `${calc.taxShare}%` }} title="Tax" />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-400" /> Cost: {fmt(calc.totalCost, currency)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Profit: {fmt(calc.totalProfit, currency)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> VAT/GST: {fmt(calc.totalTax, currency)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <p className="text-xs text-slate-400">
              Discounted unit net: <strong className="text-slate-200">{fmt(calc.discountedUnitNet, currency)}</strong>
            </p>
            <button
              type="button"
              onClick={copyQuote}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? "Quote copied!" : "Copy quote breakdown"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
