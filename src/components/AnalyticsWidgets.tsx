"use client";

import { ChevronDown, Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";

type PeriodKey = "Monthly" | "Quarterly" | "Yearly";

const EXPENSES_DATA: Record<PeriodKey, { pct: number; bars: number[] }> = {
  Monthly: { pct: 85, bars: [36, 54, 42, 74, 88, 62] },
  Quarterly: { pct: 78, bars: [48, 60, 52, 68, 76, 70] },
  Yearly: { pct: 92, bars: [42, 58, 68, 82, 92, 96] },
};

const RADIAL_DATA: Record<PeriodKey, { pct: number; subtitle: string }> = {
  Monthly: { pct: 80, subtitle: "Responses this month" },
  Quarterly: { pct: 86, subtitle: "Responses this quarter" },
  Yearly: { pct: 94, subtitle: "Annual completion" },
};

const TRANSACTIONS_DATA: Record<
  PeriodKey,
  { count: string; delta: string; bars: number[] }
> = {
  Monthly: { count: "2,534", delta: "+18.4%", bars: [34, 48, 42, 64, 86, 58] },
  Quarterly: { count: "7,418", delta: "+24.1%", bars: [45, 62, 55, 78, 92, 74] },
  Yearly: { count: "29,840", delta: "+31.2%", bars: [52, 60, 74, 84, 95, 98] },
};

function PeriodSelector({
  value,
  onChange,
  label,
}: {
  value: PeriodKey;
  onChange: (next: PeriodKey) => void;
  label: string;
}) {
  const periods: PeriodKey[] = ["Monthly", "Quarterly", "Yearly"];
  const cycleNext = () => {
    const idx = periods.indexOf(value);
    onChange(periods[(idx + 1) % periods.length]);
  };

  return (
    <button
      type="button"
      onClick={cycleNext}
      aria-label={`Change ${label} timeframe (currently ${value})`}
      className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] dark:bg-[#232A3B] hover:bg-[#EAEAEF] dark:hover:bg-[#2D364B] px-2.5 py-1 text-[11px] font-medium text-[#52525B] dark:text-[#C5CAD8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      <span>{value}</span>
      <ChevronDown size={11} aria-hidden="true" />
    </button>
  );
}

export function ExpensesWidget({ className = "" }: { className?: string }) {
  const [period, setPeriod] = useState<PeriodKey>("Monthly");
  const current = EXPENSES_DATA[period];

  return (
    <div
      className={`rounded-3xl bg-white dark:bg-[#1A1F2C] p-5 shadow-[0_20px_50px_rgba(19,19,19,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10 transition-colors duration-200 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
          Expenses
        </span>
        <PeriodSelector value={period} onChange={setPeriod} label="expenses" />
      </div>
      <div className="mt-2 text-4xl font-semibold tracking-tight text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
        {current.pct}%
      </div>
      <div className="mt-5 flex items-end justify-between gap-2 h-24">
        {current.bars.map((height, idx) => (
          <div
            key={idx}
            className="flex-1 h-full flex items-end justify-center"
          >
            <div
              style={{ height: `${height}%` }}
              className="w-full max-w-[20px] rounded-full bg-gradient-to-t from-[#165DFF] via-[#4B87FF] to-[#BFD7FF] dark:from-[#165DFF] dark:via-[#3B7BFF] dark:to-[#8BB3FF] transition-all duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function RadialGaugeWidget({ className = "" }: { className?: string }) {
  const [period, setPeriod] = useState<PeriodKey>("Monthly");
  const current = RADIAL_DATA[period];
  const totalSegments = 14;
  const activeCount = Math.round((current.pct / 100) * totalSegments);

  return (
    <div
      className={`rounded-3xl bg-white dark:bg-[#1A1F2C] p-5 shadow-[0_20px_50px_rgba(19,19,19,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10 transition-colors duration-200 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
          Card user
        </span>
        <PeriodSelector value={period} onChange={setPeriod} label="card user" />
      </div>
      <div className="relative mt-4 flex flex-col items-center">
        <svg
          viewBox="0 0 220 128"
          className="w-full max-w-[210px] overflow-visible"
          aria-hidden="true"
        >
          {Array.from({ length: totalSegments }).map((_, idx) => {
            const angle = Math.PI + (idx / (totalSegments - 1)) * Math.PI;
            const cx = Number((110 + Math.cos(angle) * 78).toFixed(2));
            const cy = Number((112 + Math.sin(angle) * 78).toFixed(2));
            const deg = Number(((angle * 180) / Math.PI + 90).toFixed(2));
            const x = Number((cx - 5.5).toFixed(2));
            const y = Number((cy - 17).toFixed(2));
            const isActive = idx < activeCount;

            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width="11"
                height="30"
                rx="5.5"
                transform={`rotate(${deg} ${cx} ${cy})`}
                className={`transition-colors duration-300 ${
                  isActive
                    ? "fill-[#165DFF] dark:fill-[#4B87FF]"
                    : "fill-[#E5ECFF] dark:fill-[#262E42]"
                }`}
              />
            );
          })}
        </svg>
        <div className="-mt-11 text-center">
          <div className="text-3xl font-semibold tracking-tight text-[#131313] dark:text-[#F4F5F8] tabular-nums">
            {current.pct}%
          </div>
          <p className="mt-0.5 text-[11px] text-[#71717A] dark:text-[#8A91A5]">
            {current.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SecurityWidget({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<"encryption" | "audit">("encryption");

  return (
    <div
      className={`rounded-3xl bg-white dark:bg-[#1A1F2C] p-5 shadow-[0_20px_50px_rgba(19,19,19,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10 transition-colors duration-200 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
          <ShieldCheck
            size={15}
            className="text-[#165DFF] dark:text-[#5B92FF]"
            aria-hidden="true"
          />
          <span>Treasury Vault</span>
        </span>
        <button
          type="button"
          onClick={() =>
            setMode((prev) => (prev === "encryption" ? "audit" : "encryption"))
          }
          className="rounded-full bg-[#EEF4FF] dark:bg-[#165DFF]/20 hover:bg-[#DCE8FF] dark:hover:bg-[#165DFF]/30 px-2.5 py-1 text-[11px] font-medium text-[#165DFF] dark:text-[#8BB3FF] transition-colors cursor-pointer"
        >
          {mode === "encryption" ? "AES-256" : "SOC-2 Log"}
        </button>
      </div>
      <p className="mt-3 text-base font-medium leading-snug text-[#131313] dark:text-[#F4F5F8]">
        Unify your data,
        <br />
        Unlock your potential
      </p>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between rounded-xl bg-[#F7F7F7] dark:bg-[#121621] px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-2 text-[#52525B] dark:text-[#A1A7B8]">
            <Lock
              size={12}
              className="text-[#165DFF] dark:text-[#5B92FF]"
              aria-hidden="true"
            />
            {mode === "encryption"
              ? "End-to-end TLS 1.3"
              : "Immutable audit trail"}
          </span>
          <span className="font-semibold text-[#131313] dark:text-[#F4F5F8] tabular-nums">
            {mode === "encryption" ? "Active" : "100%"}
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-[#F7F7F7] dark:bg-[#121621] px-3 py-2 text-xs">
          <span className="text-[#52525B] dark:text-[#A1A7B8]">
            {mode === "encryption"
              ? "Anomaly threshold"
              : "Role-based approvals"}
          </span>
          <span className="font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
            {mode === "encryption" ? "0 alerts" : "Enforced"}
          </span>
        </div>
      </div>
    </div>
  );
}

export function TransactionsWidget({ className = "" }: { className?: string }) {
  const [period, setPeriod] = useState<PeriodKey>("Monthly");
  const current = TRANSACTIONS_DATA[period];

  return (
    <div
      className={`rounded-3xl bg-white dark:bg-[#1A1F2C] p-5 shadow-[0_20px_50px_rgba(19,19,19,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-black/5 dark:border-white/10 transition-colors duration-200 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#131313] dark:text-[#F4F5F8]">
          Transactions
        </span>
        <PeriodSelector
          value={period}
          onChange={setPeriod}
          label="transactions"
        />
      </div>
      <div className="mt-2 flex items-baseline gap-2.5">
        <span className="text-3xl font-semibold tracking-tight text-[#131313] dark:text-[#F4F5F8] tabular-nums">
          {current.count}
        </span>
        <span className="text-xs font-semibold text-[#165DFF] dark:text-[#5B92FF] tabular-nums">
          {current.delta}
        </span>
      </div>
      <div className="mt-4 flex items-end justify-between gap-2 h-16">
        {current.bars.map((height, idx) => (
          <div
            key={idx}
            className="flex-1 h-full flex items-end justify-center"
          >
            <div
              style={{ height: `${height}%` }}
              className={`w-full max-w-[16px] rounded-full transition-all duration-300 ${
                idx === 4
                  ? "bg-[#165DFF] dark:bg-[#4B87FF]"
                  : "bg-gradient-to-t from-[#93C5FD] to-[#E0EAFF] dark:from-[#263B6B] dark:to-[#3A5A9E]"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroFannedCards() {
  return (
    <div className="relative mx-auto mt-10 md:mt-14 max-w-[920px] px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-4 md:gap-0">
        {/* Left tilted card */}
        <div className="hidden md:block translate-y-6 translate-x-6 -rotate-6 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-3 z-10">
          <TransactionsWidget />
        </div>

        {/* Center primary radial gauge card */}
        <div className="relative z-20 transition-transform duration-300 hover:-translate-y-1.5">
          <RadialGaugeWidget />
        </div>

        {/* Right tilted card */}
        <div className="hidden md:block translate-y-6 -translate-x-6 rotate-6 transition-transform duration-300 hover:-translate-y-1 hover:rotate-3 z-10">
          <ExpensesWidget />
        </div>
      </div>
    </div>
  );
}
