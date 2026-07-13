export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqEyebrow = "Questions of the heart";
export const faqTitle = "Frequently Asked";

export const faqItems: FaqItem[] = [
  {
    id: "f1",
    question: "What is Hit Yatra?",
    answer:
      "Hit Yatra is a spiritual pilgrimage through the sacred land of Braj — a journey of Bhakti, Seva, Satsang and Radha Naam that connects devotees with the eternal grace of Shri Radha Vallabh Lal Ji.",
  },
  {
    id: "f2",
    question: "Who can join the yatra?",
    answer:
      "Everyone is welcome. Whether you are a lifelong devotee or simply curious about Braj, Hit Yatra opens its heart to all who wish to experience divine love.",
  },
  {
    id: "f3",
    question: "When is the next yatra?",
    answer:
      "Our upcoming yatra begins in January 2026. Follow us on Instagram or reach out on WhatsApp for exact dates, itineraries and registration.",
  },
  {
    id: "f4",
    question: "What does a typical day look like?",
    answer:
      "Days flow with darshan at sacred temples, soulful kirtan and satsang, parikrama of the holy dhams, and moments of seva — all in the loving company of one divine family.",
  },
  {
    id: "f5",
    question: "How do I register or ask more?",
    answer:
      "The simplest way is to message us on WhatsApp or Instagram. We will personally guide you through everything you need to know.",
  },
];
