export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  place: string;
}

export const testimonialsEyebrow = "Reviews from the yatra";
export const testimonialsTitle = "Hearts Touched by Braj";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Walking through Barsana with Hit Yatra, I forgot the world. Every kirtan felt like Radha Rani was calling me home.",
    name: "Ananya Sharma",
    place: "Delhi",
  },
  {
    id: "t2",
    quote:
      "I came as a visitor and left as family. The seva, the satsang, the love — it changed something inside me forever.",
    name: "Rohan Mehta",
    place: "Mumbai",
  },
  {
    id: "t3",
    quote:
      "The Govardhan parikrama at dawn, chanting Radha Naam together — I have never felt so close to the divine.",
    name: "Priya Nair",
    place: "Bengaluru",
  },
  {
    id: "t4",
    quote:
      "Hit Yatra is not a tour. It is a remembrance. I still hear the kirtan in my heart weeks later.",
    name: "Vikram Singh",
    place: "Jaipur",
  },
  {
    id: "t5",
    quote:
      "Every step through Braj felt like a prayer answered. I will carry this bliss for the rest of my life.",
    name: "Meera Iyer",
    place: "Pune",
  },
  {
    id: "t6",
    quote:
      "The devotion of everyone around me lifted my own. This is what one divine family truly feels like.",
    name: "Aditya Rao",
    place: "Hyderabad",
  },
];
