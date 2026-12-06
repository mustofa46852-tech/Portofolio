import type { Category } from "../types";

/**
 * Reference size charts (portfolio demo values, general garment/foot measurements in cm).
 * Rows are matched against each product's own size labels, so only relevant sizes are shown.
 */
export interface SizeChart {
  title: string;
  unitNote: string;
  columns: string[];
  rows: Record<string, string[]>;
  howToMeasure: string[];
}

const TOPS_HOW = [
  "Lebar dada: ukur garis lurus dari ketiak kiri ke ketiak kanan saat pakaian dibentangkan datar.",
  "Panjang badan: ukur dari titik tertinggi bahu di dekat leher sampai ujung bawah pakaian.",
];

export const SIZE_CHARTS: Record<Category, SizeChart> = {
  "T-Shirts": {
    title: "Ukuran Kaos",
    unitNote: "Ukuran pakaian (garment) dalam cm",
    columns: ["Lebar Dada", "Panjang Badan"],
    rows: { S: ["52", "68"], M: ["54", "70"], L: ["56", "72"], XL: ["58", "74"] },
    howToMeasure: TOPS_HOW,
  },
  Outerwear: {
    title: "Ukuran Outerwear",
    unitNote: "Ukuran pakaian (garment) dalam cm",
    columns: ["Lebar Dada", "Panjang Badan"],
    rows: { S: ["56", "70"], M: ["58", "72"], L: ["60", "74"], XL: ["62", "76"] },
    howToMeasure: TOPS_HOW,
  },
  Pants: {
    title: "Ukuran Celana",
    unitNote: "Lingkar pinggang dan panjang dalam (inseam) dalam cm",
    columns: ["Lingkar Pinggang", "Panjang Dalam"],
    rows: {
      S: ["74", "78"],
      M: ["78", "79"],
      L: ["82", "80"],
      XL: ["86", "81"],
      "29": ["74", "78"],
      "30": ["76", "78"],
      "31": ["79", "80"],
      "32": ["81", "80"],
      "33": ["84", "81"],
      "34": ["86", "81"],
      "35": ["89", "82"],
      "36": ["91", "82"],
    },
    howToMeasure: [
      "Lingkar pinggang: ukur melingkar pada bagian pinggang tempat celana biasa dikenakan.",
      "Panjang dalam: ukur dari pangkal selangkangan sampai ujung bawah celana.",
    ],
  },
  Footwear: {
    title: "Ukuran Sepatu (EU)",
    unitNote: "Perkiraan panjang telapak kaki dalam cm",
    columns: ["Panjang Kaki"],
    rows: { "39": ["24,5"], "40": ["25,0"], "41": ["26,0"], "42": ["26,5"], "43": ["27,5"], "44": ["28,0"], "45": ["28,5"] },
    howToMeasure: [
      "Berdirilah di atas kertas, tandai ujung tumit dan ujung jari kaki terpanjang, lalu ukur jaraknya.",
      "Jika berada di antara dua ukuran, pilih ukuran yang lebih besar.",
    ],
  },
};
