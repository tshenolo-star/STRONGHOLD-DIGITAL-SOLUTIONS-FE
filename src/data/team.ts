export type Member = {
  name: string;
  role: string;
  photo?: string;
};

export type Workstream = {
  role: string;
  responsibility: string;
};

export const team: Member[] = [
  {
    name: "TSHENOLO LEKEPA",
    role: "Director",
  },
  { name: "SENOKO THATO LONIA", role: "Director" },
  { name: "MALINDI MUSA", role: "Director" },
  { name: "MACHOBANE RETHABILE ANNA", role: "Director" },
  { name: "MABITLE LERATO", role: "Director" },
  { name: "KIBI TOHELO EMMANUEL", role: "Member" },
  { name: "MOLAWA MAMPOLAI", role: "Member" },
  { name: "NHLAPO THANDIWE YVONNE", role: "Member" },
  { name: "DZANIBE PRUDENCE SINEZIWE", role: "Member" },
  { name: "MOLELEKWA MOCWANA AZARIEL", role: "Member" },
];

export const workstreams: Workstream[] = [
  {
    role: "Business lead",
    responsibility: "Company direction, sales, partnerships, finances, client relationships and administration.",
  },
  {
    role: "Software development lead",
    responsibility: "Requirements, development, testing, deployment, documentation and maintenance.",
  },
  {
    role: "IT support and hardware lead",
    responsibility: "Repairs, installations, device support, asset records and customer support.",
  },
  {
    role: "Network and security lead",
    responsibility: "Firewalls, networking, secure configurations, assessments and monitoring.",
  },
  {
    role: "Cloud and AWS lead",
    responsibility: "Cloud architecture, deployment, access management, backups, monitoring and cost control.",
  },
  {
    role: "Shared operations",
    responsibility: "Marketing, scheduling, ticket administration, invoicing and customer communication.",
  },
];
