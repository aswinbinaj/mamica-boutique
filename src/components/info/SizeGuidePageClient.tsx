"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SIZE_CHARTS } from "@/data/size-charts";
import { inToCm } from "@/lib/format";
import { getWhatsAppUrl } from "@/config/store";

const TABS = [
  { id: "maternity-wear", label: "Maternity Wear" },
  { id: "ready-to-wear-blouses", label: "Ready-to-Wear Blouses" },
  { id: "sarees", label: "Sarees" },
  { id: "jewellery", label: "Jewellery" },
];

export function SizeGuidePageClient() {
  const [activeId, setActiveId] = useState("maternity-wear");
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const chart = SIZE_CHARTS[activeId];

  const formatVal = (val?: number) => {
    if (val === undefined) return "—";
    return unit === "in" ? `${val}"` : `${inToCm(val)} cm`;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ece7db] pb-5">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`px-4 py-2 text-xs tracking-[0.08em] border transition-colors cursor-pointer ${
                activeId === tab.id
                  ? "bg-[#0b4c25] border-[#0b4c25] text-[#ebd09d]"
                  : "bg-white border-[#d9d2c3] text-[#16201a] hover:border-[#b79456]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="inline-flex border border-[#b79456] bg-white self-start shrink-0">
          <button
            type="button"
            onClick={() => setUnit("in")}
            className={`px-4 py-1.5 text-xs uppercase tracking-[0.14em] cursor-pointer ${
              unit === "in" ? "bg-[#0b4c25] text-[#ebd09d]" : "text-[#16201a]"
            }`}
          >
            Inches
          </button>
          <button
            type="button"
            onClick={() => setUnit("cm")}
            className={`px-4 py-1.5 text-xs uppercase tracking-[0.14em] cursor-pointer ${
              unit === "cm" ? "bg-[#0b4c25] text-[#ebd09d]" : "text-[#16201a]"
            }`}
          >
            CM
          </button>
        </div>
      </div>

      <div>
        <h2 className="font-display text-3xl text-[#0b4c25]">{chart.title}</h2>
        <p className="mt-1.5 text-sm text-[#474b43]">{chart.subtitle}</p>
      </div>

      <div className="overflow-x-auto border border-[#e5ded0]">
        <table className="w-full text-left border-collapse min-w-[460px]">
          <thead>
            <tr className="bg-[#0b4c25] text-[#ebd09d] text-xs uppercase tracking-[0.14em]">
              <th className="py-3.5 px-5 font-medium">Size</th>
              {chart.columns.map((col) => (
                <th key={col.key} className="py-3.5 px-5 font-medium">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ece7db] text-sm text-[#16201a]">
            {chart.rows.map((row) => (
              <tr key={row.size} className="hover:bg-[#fbf9f4]">
                <td className="py-3.5 px-5 font-medium text-[#0b4c25] whitespace-nowrap">
                  {row.size}
                </td>
                {chart.columns.map((col) => {
                  const val = row[col.key];
                  return (
                    <td key={col.key} className="py-3.5 px-5 whitespace-nowrap">
                      {col.isMeasurement
                        ? formatVal(typeof val === "number" ? val : undefined)
                        : val ?? "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed text-[#474b43] bg-[#f4f0e8] border-l-2 border-[#b79456] px-4 py-3">
        {chart.note}
      </p>

      <div>
        <h3 className="font-display text-2xl text-[#0b4c25] mb-4">How to Measure</h3>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {chart.howToMeasure.map((item) => (
            <div key={item.part} className="p-4 bg-[#fbf9f4] border border-[#ece7db]">
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[#806230]">
                {item.part}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#474b43]">
                {item.instruction}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pt-4 border-t border-[#ece7db] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#66695f]">
          Still unsure about your size? Our team is happy to help check garment measurements.
        </p>
        <a
          href={getWhatsAppUrl("Hello Mamica Boutique, could you please advise on sizing?")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] hover:text-[#806230]"
        >
          <MessageCircle className="w-4 h-4 text-[#25d366]" />
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
