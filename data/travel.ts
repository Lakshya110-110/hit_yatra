export type EventCategory = {
  id: string;
  title: string;
  description: string;
};

export type TravelInclusion = {
  id: string;
  title: string;
  description: string;
};

export const travelEyebrow = "Come as a pilgrim";
export const travelTitle = "The journey is held for you";
export const travelDescription =
  "From the first welcome to the last darshan, every practical detail is arranged so your heart can stay with Braj.";

export const travelInclusions: TravelInclusion[] = [
  {
    id: "stay",
    title: "Comfortable stay",
    description: "Rest in thoughtfully chosen accommodation with clean AC rooms after each day in Braj.",
  },
  {
    id: "bus",
    title: "AC bus travel",
    description: "Move between sacred places together in a comfortable, air-conditioned bus.",
  },
  {
    id: "meals",
    title: "Sattvic meals",
    description: "Simple, nourishing meals are part of the yatra, served with the warmth of seva.",
  },
  {
    id: "explore",
    title: "Explore Braj",
    description: "Discover Vrindavan, Barsana, Nandgaon, Govardhan and the living stories between them.",
  },
];

export const eventCategories: EventCategory[] = [
  {
    id: "kirtan",
    title: "Kirtan",
    description: "Let the holy name gather everyone into one voice.",
  },
  {
    id: "priyalal-sewa",
    title: "Priyalal Sewa",
    description: "Experience loving service offered at the feet of Priya-Lal.",
  },
  {
    id: "sakhi-sewa",
    title: "Sakhi Sewa",
    description: "A tender, intimate expression of seva, remembrance and devotion.",
  },
  {
    id: "sant-kripa",
    title: "Sant Kripa",
    description: "Receive the company, guidance and grace of saints on the path.",
  },
  {
    id: "braj-darshan",
    title: "Braj Darshan",
    description: "Walk the sacred places slowly, with time for darshan and reflection.",
  },
];