"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const COUNTRY_CODES = [
  { label: "Pakistan (+92)", code: "92" },
  { label: "Saudi Arabia (+966)", code: "966" },
  { label: "United Kingdom (+44)", code: "44" },
  { label: "United Arab Emirates (+971)", code: "971" },
  { label: "United States / Canada (+1)", code: "1" },
  { label: "Custom country code", code: "" },
] as const;

const TEMPLATES = [
  ["Project quote", "Hi! I saw your website and would like a quote for a new project."],
  ["Book appointment", "Hello, I would like to book an appointment this week. What slots are available?"],
  ["Order enquiry", "Assalam-o-Alaikum, I'd like details and pricing for an order."],
  ["Export / B2B RFQ", "Hello, we are interested in wholesale MOQ and sample pricing."],
] as const;

const inputCls =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-sky-400";

export default function WhatsappQrClient() {
  const [countryCode, setCountryCode] = useState("92");
  const [customCode, setCustomCode] = useState("92");
  const [phone, setPhone] = useState("3256036838");
  const [message, setMessage] = useState(
    "Hi! I found your business online and would like to discuss a project."
  );
  const [qrState, setQrState] = useState<{ url: string; png: string }>({ url: "", png: "" });
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const activeCode = (countryCode || customCode).replace(/\D/g, "");

  const waUrl = useMemo(() => {
    const cleanPhone = phone.replace(/\D/g, "").replace(/^0+/, "");
    const fullNumber = `${activeCode}${cleanPhone}`;
    if (fullNumber.length < 7) return "";
    const text = message.trim();
    return text
      ? `https://wa.me/${fullNumber}?text=${encodeURIComponent(text)}`
      : `https://wa.me/${fullNumber}`;
  }, [activeCode, phone, message]);

  useEffect(() => {
    if (!waUrl) return;
    let active = true;
    QRCode.toDataURL(waUrl, {
      width: 380,
      margin: 2,
      color: { dark: "#0B1F3B", light: "#FFFFFF" },
      errorCorrectionLevel: "M",
    })
      .then((dataUrl) => {
        if (active) setQrState({ url: waUrl, png: dataUrl });
      })
      .catch(() => {
        if (active) setQrState({ url: "", png: "" });
      });
    return () => {
      active = false;
    };
  }, [waUrl]);

  const png = waUrl && qrState.url === waUrl ? qrState.png : "";

  const htmlSnippet = waUrl
    ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>`
    : "";

  const downloadSvg = async () => {
    if (!waUrl) return;
    const svg = await QRCode.toString(waUrl, {
      type: "svg",
      margin: 2,
      color: { dark: "#0B1F3B", light: "#FFFFFF" },
      errorCorrectionLevel: "M",
    });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "whatsapp-chat-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyLink = async () => {
    if (!waUrl) return;
    await navigator.clipboard.writeText(waUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1600);
  };

  const copyHtml = async () => {
    if (!htmlSnippet) return;
    await navigator.clipboard.writeText(htmlSnippet);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 1600);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-slate-200">
              Country dial code
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className={inputCls}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.label} value={c.code} className="bg-[#0B1F3B] text-white">
                    {c.label}
                  </option>
                ))}
              </select>
            </label>

            {countryCode === "" ? (
              <label className="block text-sm text-slate-200">
                Custom code (digits)
                <input
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value.replace(/\D/g, ""))}
                  className={inputCls}
                  placeholder="971"
                  inputMode="numeric"
                />
              </label>
            ) : (
              <label className="block text-sm text-slate-200">
                WhatsApp phone number
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputCls}
                  placeholder="325 6036838 (no leading 0 needed)"
                  inputMode="tel"
                />
              </label>
            )}
          </div>

          {countryCode === "" && (
            <label className="block text-sm text-slate-200">
              WhatsApp phone number
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputCls}
                placeholder="501234567"
                inputMode="tel"
              />
            </label>
          )}

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="wa-msg" className="text-sm text-slate-200">
                Pre-filled customer message (optional)
              </label>
              <span className="text-xs text-slate-400">{message.length} chars</span>
            </div>
            <textarea
              id="wa-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={inputCls}
              placeholder="Write the message customers will see pre-filled in WhatsApp..."
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {TEMPLATES.map(([label, text]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setMessage(text)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-sky-300 transition hover:border-sky-400 hover:bg-sky-500/15"
                >
                  + {label}
                </button>
              ))}
            </div>
          </div>

          {waUrl && (
            <div className="space-y-3 rounded-xl border border-white/10 bg-[#02050B]/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                Your generated wa.me link
              </p>
              <p className="break-all font-mono text-xs text-slate-200">{waUrl}</p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
                >
                  {copiedLink ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {copiedLink ? "Link copied!" : "Copy link"}
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981] px-4 py-2 text-xs font-bold text-[#02050B] transition hover:bg-[#34D399]"
                >
                  <FaWhatsapp size={14} aria-hidden="true" />
                  Test in WhatsApp
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={copyHtml}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  <Copy size={12} aria-hidden="true" />
                  {copiedHtml ? "HTML copied!" : "Copy HTML link"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live QR & Chat Preview */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center lg:col-span-6">
          {png ? (
            <>
              <div className="rounded-2xl bg-white p-4 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={png}
                  alt={`WhatsApp QR code for +${activeCode}${phone.replace(/\D/g, "").replace(/^0+/, "")}`}
                  className="h-56 w-56"
                />
                <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-[#0B1F3B]">
                  <FaWhatsapp size={15} className="text-[#059669]" aria-hidden="true" />
                  Scan to chat on WhatsApp
                </p>
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={png}
                  download="whatsapp-chat-qr.png"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  <Download size={15} aria-hidden="true" />
                  Download PNG
                </a>
                <button
                  type="button"
                  onClick={downloadSvg}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <Download size={15} aria-hidden="true" />
                  Download SVG
                </button>
              </div>
            </>
          ) : (
            <p className="max-w-xs text-sm text-amber-300">
              Enter a valid country code and phone number (at least 7 digits total) to generate your WhatsApp link and QR code.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
