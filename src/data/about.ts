import { site } from "./site";

export const aboutStats = [
  { value: "2026", label: "registered with the CIPC" },
  { value: "10", label: "co-operative members" },
  { value: "5", label: "directors" },
  { value: "6", label: "service areas" },
];

export const storyParagraphs = [
  "StrongHold Digital Solutions delivers software development and practical IT services that help organisations work smarter, stay connected and operate securely. We are software developers and technology service providers, and our work brings together programming, API integrations, IT support, systems administration, network security and cloud technologies.",
  `We are registered as ${site.legalName} (CIPC registration number ${site.registrationNumber}) and are based in the Vaal. We chose the co-operative model on purpose: every member has a stake in the quality of our work, and every project has a named lead accountable for it.`,
  "We choose tools and platforms according to your requirements, environment, security needs, budget and long-term support. We do not assume that one technology is right for every client.",
];

export const mission =
  "To develop and deliver dependable, secure and practical technology solutions that help clients solve problems, improve operations and make confident use of digital tools.";

export const vision =
  "To become a trusted technology partner recognised for thoughtful software, reliable IT services, responsive support and continuous improvement.";

export const coopPoints = [
  {
    title: "Shared ownership",
    text: "Our members own the company together. The business is run for its members and its clients, not for outside shareholders.",
  },
  {
    title: "One member, one voice",
    text: "Important decisions are made democratically, with directors elected to run the day-to-day business and report back to the members.",
  },
  {
    title: "Accountable delivery",
    text: "Every project has a named lead who answers for scope, quality and communication from the first call to the final handover.",
  },
];

export const values = [
  { title: "Integrity", text: "Honest communication, responsible decisions and respect for your information." },
  { title: "Client focus", text: "We listen first and shape solutions around your real requirements." },
  { title: "Reliability", text: "Clear commitments, careful delivery and dependable support." },
  { title: "Innovation", text: "We use modern technology where it creates meaningful value for you." },
  { title: "Collaboration", text: "We work constructively with clients and specialist partners when needed." },
  { title: "Security mindset", text: "Privacy, access, resilience and data protection are considered throughout delivery." },
];

export const companyDetails = [
  { label: "Trading name", value: site.name },
  { label: "Registered legal name", value: site.legalName },
  { label: "CIPC registration number", value: site.registrationNumber },
  { label: "Registration date", value: site.registrationDate },
  { label: "Service area", value: site.location },
  { label: "Remote services", value: "Available nationally by arrangement" },
];
