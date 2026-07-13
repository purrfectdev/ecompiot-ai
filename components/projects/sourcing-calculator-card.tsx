"use client";

import { useMemo, useState } from "react";
import {
  calculateSourcing,
  SourcingInput,
} from "@/lib/validation/sourcing-calculator";
import { TrendingUp } from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export function SourcingCalculatorCard({
  defaultInput,
}: {
  defaultInput: Partial<SourcingInput>;
}) {
  const [input, setInput] = useState<SourcingInput>({
    productPrice: defaultInput.productPrice ?? 29.99,
    productCost: defaultInput.productCost ?? 12.8,
    shippingCost: defaultInput.shippingCost ?? 4,
    packagingCost: defaultInput.packagingCost ?? 1,
    platformFeeRate: defaultInput.platformFeeRate ?? 0.1,
    adCostPerOrder: defaultInput.adCostPerOrder ?? 8,
  });

  const result = useMemo(() => {
    return calculateSourcing(input);
  }, [input]);

  function update<K extends keyof SourcingInput>(key: K, value: string) {
    setInput((prev) => ({
      ...prev,
      [key]: Number(value),
    }));
  }

  return (
    <section className="mt-10 rounded-2xl border border-indigo-500/30 bg-slate-900 p-6 sm:p-8">
      <div className="flex items-center gap-2">
        <TrendingUp className="text-indigo-300" size={18} />
        <h2 className="text-lg font-semibold text-white">
          Sourcing Calculator
        </h2>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Input
          label="Selling price"
          value={input.productPrice}
          onChange={(v) => update("productPrice", v)}
        />

        <Input
          label="Product cost"
          value={input.productCost}
          onChange={(v) => update("productCost", v)}
        />

        <Input
          label="Shipping cost"
          value={input.shippingCost}
          onChange={(v) => update("shippingCost", v)}
        />

        <Input
          label="Packaging cost"
          value={input.packagingCost}
          onChange={(v) => update("packagingCost", v)}
        />

        <Input
          label="Platform fee rate (e.g. 0.1)"
          value={input.platformFeeRate}
          onChange={(v) => update("platformFeeRate", v)}
        />

        <Input
          label="Ad CPA"
          value={input.adCostPerOrder}
          onChange={(v) => update("adCostPerOrder", v)}
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <ResultCard
          label="Gross margin"
          value={`${formatNumber(result.grossMargin)}%`}
        />
        <ResultCard
          label="Gross profit"
          value={`$${formatCurrency(result.grossProfit)}`}
        />
        <ResultCard
          label="Break-even CPA"
          value={`$${formatCurrency(result.breakEvenCPA)}`}
        />
        <ResultCard
          label="Status"
          value={result.isHealthy ? "Healthy" : "Risky"}
        />
      </div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-xs text-slate-400">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
      />
    </div>
  );
}

function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
