export type SupportPackage = {
  name: string;
  forWho: string;
  includes: string[];
};

export const supportPackages: SupportPackage[] = [
  {
    name: "Essential IT Care",
    forWho: "Small teams that need dependable everyday help.",
    includes: [
      "Basic remote support",
      "Routine system checks",
      "Troubleshooting for covered users and devices",
      "Monthly summary of work done",
    ],
  },
  {
    name: "Business IT Management",
    forWho: "Growing businesses that rely on their IT every day.",
    includes: [
      "Remote support",
      "Agreed on-site support",
      "Network maintenance",
      "Backup checks",
      "Regular reporting",
    ],
  },
  {
    name: "Managed IT and Cybersecurity",
    forWho: "Organisations that want their IT and security looked after end to end.",
    includes: [
      "Managed support",
      "Firewall administration",
      "Endpoint security",
      "Cloud support",
      "Backup monitoring",
      "Regular reviews with you",
    ],
  },
];

export const packageNotes = [
  "Every package is quoted after a discovery conversation.",
  "We agree covered users, devices, sites, service hours and response targets in writing.",
  "Projects, hardware, licences and after-hours work are quoted separately.",
];
