import type { IconType } from "react-icons";
import { PiFlowerLotusDuotone, PiEyeDuotone, PiPathDuotone, PiUsersThreeDuotone } from "react-icons/pi";

export interface WhyItem {
  id: string;
  label: string;
  title: string;
  body: string;
  icon: IconType;
}

export const whyEyebrow = "The purpose";
export const whyTitle = "Why Hit Yatra Began";

export const whyItems: WhyItem[] = [
  {
    id: "mission",
    label: "Mission",
    title: "To carry Braj into every heart",
    body: "To spread the love, devotion, teachings and experience of Hit Yatra, connecting devotees with the eternal land of Braj through Bhakti, Seva, Satsang and Radha Naam.",
    icon: PiFlowerLotusDuotone,
  },
  {
    id: "vision",
    label: "Vision",
    title: "One divine family",
    body: "A world where every devotee, wherever they are, can taste the bliss of Radha Naam and feel the sacred rhythm of Braj as their own home.",
    icon: PiEyeDuotone,
  },
  {
    id: "objectives",
    label: "Objectives",
    title: "Bhakti, Seva & Satsang",
    body: "To organise soulful yatras, kirtan and satsang, to serve the holy dhams and their people, and to keep the timeless leelas of Ladli Ji and Lal Ji alive for generations.",
    icon: PiPathDuotone,
  },
  {
    id: "organizers",
    label: "Who Organises",
    title: "Guided by devotion",
    body: "Hit Yatra is lovingly organised by Akshay Harivanshi and a family of devotees dedicated to the seva of Shri Radha Vallabh Lal Ji and the land of Braj.",
    icon: PiUsersThreeDuotone,
  },
];
