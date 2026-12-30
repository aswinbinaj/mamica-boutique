"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Ruler, X } from "lucide-react";
import { getSizeChart } from "@/data/size-charts";
import { inToCm } from "@/lib/format";
import { getWhatsAppUrl } from "@/config/store";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  chartId: string;
  productName?: string;
}

export function SizeGuideModal({
  isOpen,
  onClose,
  chartId,
  productName,
}: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const chart = getSizeChart(chartId);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const formatMeasure = (val?: number) => {
    if (val === undefined) return "—";
    if (unit === "in") return `${val}"`;
    return `${inToCm(val)} cm`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-[#041808]/55 backdrop-blur-[2px]"
          />
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="size-guide-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#fbf9f4] border border-[#b79456]/50 shadow-[var(--shadow-soft)]"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-[#e5ded0] px-6 py-4 flex items-start justify-between gap-4 z-10">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#806230]">
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide
                  </p>
                  <h2
                    id="size-guide-title"
                    className="mt-1 font-display text-2xl md:text-3xl text-[#0b4c25]"
                  >
                    {chart.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-[#16201a] hover:text-[#0b4c25] cursor-pointer"
                  aria-label="Close size guide"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-[#474b43] max-w-md">{chart.subtitle}</p>
                  {/* Inches / CM Toggle */}
                  <div className="inline-flex border border-[#b79456] bg-white self-start shrink-0">
                    <button
                      type="button"
                      onClick={() => setUnit("in")}
                      className={`px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        unit === "in"
                          ? "bg-[#0b4c25] text-[#ebd09d] font-medium"
                          : "text-[#16201a] hover:bg-[#fbf9f4]"
                      }`}
                    >
                      Inches
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit("cm")}
                      className={`px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        unit === "cm"
                          ? "bg-[#0b4c25] text-[#ebd09d] font-medium"
                          : "text-[#16201a] hover:bg-[#fbf9f4]"
                      }`}
                    >
                      CM
                    </button>
                  </div>
                </div>

                {/* Responsive Table */}
                <div className="overflow-x-auto border border-[#e5ded0] bg-white">
                  <table className="w-full text-left border-collapse min-w-[440px]">
                    <thead>
                      <tr className="bg-[#0b4c25] text-[#ebd09d] text-[11px] uppercase tracking-[0.14em]">
                        <th className="py-3 px-4 font-medium">Size</th>
                        {chart.columns.map((col) => (
                          <th key={col.key} className="py-3 px-4 font-medium">
                            {col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ece7db] text-sm text-[#16201a]">
                      {chart.rows.map((row) => (
                        <tr key={row.size} className="hover:bg-[#fbf9f4]">
                          <td className="py-3 px-4 font-medium text-[#0b4c25] whitespace-nowrap">
                            {row.size}
                          </td>
                          {chart.columns.map((col) => {
                            const val = row[col.key];
                            return (
                              <td key={col.key} className="py-3 px-4 whitespace-nowrap">
                                {col.isMeasurement
                                  ? formatMeasure(typeof val === "number" ? val : undefined)
                                  : val ?? "—"}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Fit Note */}
                <p className="text-xs leading-relaxed text-[#474b43] bg-[#f4f0e8] border-l-2 border-[#b79456] px-4 py-3">
                  {chart.note}
                </p>

                {/* How to Measure */}
                <div>
                  <h3 className="font-display text-xl text-[#0b4c25] mb-3">
                    How to Measure
                  </h3>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {chart.howToMeasure.map((item) => (
                      <div
                        key={item.part}
                        className="p-3.5 bg-white border border-[#ece7db]"
                      >
                        <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[#806230]">
                          {item.part}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#474b43]">
                          {item.instruction}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Fit Help WhatsApp */}
                <div className="pt-2 border-t border-[#e5ded0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#66695f]">
                    Unsure about your exact fit? Our team is happy to help.
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Mamica Boutique, could you please advise on sizing for ${
                        productName || "one of your garments"
                      }?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#0b4c25] hover:text-[#806230] shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25d366]" />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
