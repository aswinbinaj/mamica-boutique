export interface SizeChartRow {
  size: string;
  bust?: number;
  waist?: number;
  hips?: number;
  shoulder?: number;
  length?: number;
  sleeve?: number;
  ukSize?: string;
}

export interface SizeChartDefinition {
  id: string;
  title: string;
  subtitle: string;
  note: string;
  columns: Array<{
    key: keyof Omit<SizeChartRow, "size">;
    label: string;
    isMeasurement?: boolean;
  }>;
  rows: SizeChartRow[]; // Stored in INCHES; converted dynamically to CM
  howToMeasure: Array<{
    part: string;
    instruction: string;
  }>;
}

export const SIZE_CHARTS: Record<string, SizeChartDefinition> = {
  "maternity-wear": {
    id: "maternity-wear",
    title: "Maternity & Nursing Dress Size Guide",
    subtitle: "Relaxed body measurements designed for pregnancy comfort and ease.",
    note: "Tip: Choose your pre-pregnancy UK size unless you prefer an extra-relaxed fit. Reach out on WhatsApp if you are between sizes.",
    columns: [
      { key: "ukSize", label: "UK Size" },
      { key: "bust", label: "Bust", isMeasurement: true },
      { key: "waist", label: "Under Bust / Empire", isMeasurement: true },
      { key: "hips", label: "Hips", isMeasurement: true },
      { key: "shoulder", label: "Shoulder", isMeasurement: true },
      { key: "length", label: "Dress Length", isMeasurement: true },
    ],
    rows: [
      { size: "M", ukSize: "10–12", bust: 38, waist: 34, hips: 44, shoulder: 15, length: 48 },
      { size: "L", ukSize: "12–14", bust: 40, waist: 36, hips: 46, shoulder: 15.5, length: 49 },
      { size: "XL", ukSize: "14–16", bust: 42, waist: 38, hips: 48, shoulder: 16, length: 50 },
      { size: "2XL", ukSize: "16–18", bust: 44, waist: 40, hips: 50, shoulder: 16.5, length: 50.5 },
    ],
    howToMeasure: [
      {
        part: "Bust",
        instruction: "Measure gently around the fullest part of your bust while wearing a comfortable nursing or maternity bra.",
      },
      {
        part: "Under Bust / Empire",
        instruction: "Measure directly beneath the bust where the empire seam sits, keeping the tape level and snug without squeezing.",
      },
      {
        part: "Hips",
        instruction: "Stand naturally and measure around the fullest part of your hips for relaxed flowing drape.",
      },
      {
        part: "Length",
        instruction: "Measure from the highest point of your shoulder straight down over the bump to your desired hem.",
      },
    ],
  },
  "ready-to-wear-blouses": {
    id: "ready-to-wear-blouses",
    title: "Ready-to-Wear Blouse Size Guide",
    subtitle: "Tailored blouse body measurements (garment includes ~1.5 in alteration allowance).",
    note: "If you prefer a slightly looser fit across the bust or armhole, we recommend sizing up one option.",
    columns: [
      { key: "ukSize", label: "UK Size" },
      { key: "bust", label: "Bust", isMeasurement: true },
      { key: "waist", label: "Under Bust", isMeasurement: true },
      { key: "shoulder", label: "Shoulder", isMeasurement: true },
      { key: "sleeve", label: "Sleeve Length", isMeasurement: true },
      { key: "length", label: "Blouse Length", isMeasurement: true },
    ],
    rows: [
      { size: "34 (S)", ukSize: "8", bust: 34, waist: 28, shoulder: 14, sleeve: 10, length: 14.5 },
      { size: "36 (M)", ukSize: "10", bust: 36, waist: 30, shoulder: 14.5, sleeve: 10.5, length: 15 },
      { size: "38 (L)", ukSize: "12", bust: 38, waist: 32, shoulder: 15, sleeve: 11, length: 15.5 },
      { size: "40 (XL)", ukSize: "14", bust: 40, waist: 34, shoulder: 15.5, sleeve: 11, length: 16 },
      { size: "42 (2XL)", ukSize: "16", bust: 42, waist: 36, shoulder: 16, sleeve: 11.5, length: 16.5 },
    ],
    howToMeasure: [
      {
        part: "Bust",
        instruction: "Measure around the fullest part of your chest with a fitted blouse or saree bra on.",
      },
      {
        part: "Under Bust",
        instruction: "Measure straight around your ribcage where the blouse hem finishes.",
      },
      {
        part: "Shoulder",
        instruction: "Measure across the back from one shoulder seam point to the other.",
      },
      {
        part: "Blouse Length",
        instruction: "Measure from the top shoulder seam straight down to your desired blouse hem.",
      },
    ],
  },
  sarees: {
    id: "sarees",
    title: "Saree Drape & Dimensions Guide",
    subtitle: "Standard unstitched saree drape measurements with running blouse piece.",
    note: "All Mamica Boutique sarees are generously cut for effortless pleats and graceful pallu draping across all heights.",
    columns: [
      { key: "length", label: "Saree Length", isMeasurement: true },
      { key: "waist", label: "Saree Width", isMeasurement: true },
      { key: "bust", label: "Blouse Piece", isMeasurement: true },
    ],
    rows: [
      { size: "Free Size", length: 216, waist: 45, bust: 32 },
    ],
    howToMeasure: [
      {
        part: "Saree Length",
        instruction: "Standard drape measures approximately 5.5 metres (216 inches), allowing generous pleating for UK heights 5'0\" to 5'10\".",
      },
      {
        part: "Blouse Piece",
        instruction: "Includes an unstitched matching running blouse fabric (~0.8 metres / 32 inches), ready to tailor to your exact measurements.",
      },
      {
        part: "Pair with Ready-to-Wear",
        instruction: "Prefer skipping tailoring? Browse our Ready-to-Wear Blouses collection for effortless matching.",
      },
    ],
  },
  jewellery: {
    id: "jewellery",
    title: "Jewellery Fit & Length Guide",
    subtitle: "Necklace drop and adjustable closure guide.",
    note: "All Mamica necklaces feature adjustable dori cords or extender chains to suit both high-neck blouses and classic sweetheart necklines.",
    columns: [
      { key: "length", label: "Chain / Cord Span", isMeasurement: true },
      { key: "waist", label: "Pendant Drop", isMeasurement: true },
    ],
    rows: [
      { size: "Adjustable", length: 18, waist: 3.5 },
    ],
    howToMeasure: [
      {
        part: "Adjustable Fit",
        instruction: "Tighten the silk dori cord to wear high as a collar choker, or loosen it to rest gracefully at the collarbone.",
      },
      {
        part: "Earrings Care",
        instruction: "Store individually inside soft pouches away from perfumes, hairspray, and direct moisture to preserve the antique gold finish.",
      },
    ],
  },
};

export function getSizeChart(chartId: string): SizeChartDefinition {
  return SIZE_CHARTS[chartId] ?? SIZE_CHARTS["maternity-wear"];
}
