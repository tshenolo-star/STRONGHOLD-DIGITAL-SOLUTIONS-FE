export type TrustFact = { label: string; count?: number; suffix?: string; text?: string };

export const trustFacts: TrustFact[] = [
  { count: 6, label: "service areas under one roof" },
  { count: 24, suffix: "/7", label: "available to receive your enquiries" },
  { count: 20, suffix: "+", label: "clients and partners we work with" },
  { text: "Vaal", label: "based locally, supporting clients remotely nationwide" },
];

export const reasons = [
  {
    title: "Software and IT under one roof",
    text: "Developers, support technicians and security specialists work as one team, so you do not chase several suppliers.",
  },
  {
    title: "Security built in",
    text: "We consider privacy, access, resilience and data protection throughout delivery, not as an afterthought.",
  },
  {
    title: "POPIA-aware by design",
    text: "We handle personal information with care and build with the Protection of Personal Information Act (POPIA) in mind. Read our Privacy Policy to see how we treat your data.",
  },
  {
    title: "Clear scope and communication",
    text: "Every project has a named lead, an agreed scope, timeline and acceptance criteria, and a handover record.",
  },
  {
    title: "Local and on the ground",
    text: "We are based in the Vaal, visit clients on site by arrangement and support businesses remotely across South Africa.",
  },
  {
    title: "Owned by the people who do the work",
    text: "You speak directly to the specialists building and supporting your systems, with no sales layer in between.",
  },
];

export const freeCheck = {
  title: "Start with a free IT and security check",
  text: "Not sure where your business stands? Book a short conversation with us. We look at how your devices, network, email and backups are set up and send you a plain-language summary of the main risks and the quick wins.",
  points: [
    "A short call or visit to understand how your business uses technology",
    "A review of your devices, Wi-Fi, email, backups and passwords",
    "A written summary with priorities, so you know what to fix first",
    "No obligation to buy anything afterwards",
  ],
  cta: { label: "Book your free check", service: "Free IT and security check" },
};

export const industriesSection = {
  id: "industries",
  title: "Industries we support",
  text: "We work with businesses and individuals, and tailor the service to the size of your environment, the software you rely on and the rules your sector has to follow.",
};

export const clientSegments = [
  {
    title: "Small and medium businesses",
    text: "IT support, Wi-Fi and networking, Microsoft 365, backup and security reviews.",
  },
  {
    title: "Schools and training centres",
    text: "Computer lab support, device maintenance, Wi-Fi and management software.",
  },
  {
    title: "Accounting and law firms",
    text: "Secure email, endpoint protection, backup, access control and ongoing support.",
  },
  {
    title: "Retail and hospitality",
    text: "Point-of-sale and network support, inventory systems, Wi-Fi and device maintenance.",
  },
  {
    title: "Property and estate businesses",
    text: "Websites, property software, cloud hosting and managed IT.",
  },
  {
    title: "Individuals and home users",
    text: "Computer repairs, upgrades, Wi-Fi, software setup and data migration.",
  },
];

export const testimonialsSection = {
  title: "What clients say",
  text: "Feedback from the businesses we work with will appear here.",
};

export const testimonials = [
  {
    quote: "Placeholder testimonial. Replace this text with a real quote from a client once you have their permission to share it.",
    name: "Client name",
    role: "Role, Company",
  },
  {
    quote: "Placeholder testimonial. Replace this text with a real quote from a client once you have their permission to share it.",
    name: "Client name",
    role: "Role, Company",
  },
  {
    quote: "Placeholder testimonial. Replace this text with a real quote from a client once you have their permission to share it.",
    name: "Client name",
    role: "Role, Company",
  },
];
