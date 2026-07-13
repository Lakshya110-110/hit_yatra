export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export const statsEyebrow = "A living devotion";
export const statsTitle = "The Journey So Far";

export const stats: Stat[] = [
  { id: "years", value: 8, suffix: "+", label: "Years" },
  { id: "yatras", value: 25, suffix: "+", label: "Yatras" },
  { id: "devotees", value: 10, suffix: "k+", label: "Devotees" },
  { id: "photos", value: 5, suffix: "k+", label: "Photos" },
  { id: "temples", value: 12, suffix: "+", label: "Temples" },
];
