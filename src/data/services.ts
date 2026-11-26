export type ServiceItem = {
  title: string;
  description: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  icon: "code" | "wrench" | "shield" | "cloud" | "network" | "bulb";
  image: string;
  imageAlt: string;
  summary: string;
  bestFor: string;
  items: ServiceItem[];
};

export type AdditionalService = {
  title: string;
  text: string;
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "software-development",
    title: "Software and digital solutions",
    icon: "code",
    image: "/images/services/software-development.jpg",
    imageAlt: "Monitor showing software code",
    summary:
      "Purpose-built software, websites and web platforms designed around your real operational needs, then maintained and improved as your business grows.",
    bestFor:
      "Businesses and organisations that need a custom system, a professional website, an online store or better connections between the tools they already use.",
    items: [
      {
        title: "Custom software and web applications",
        description:
          "Purpose-built business applications for your internal operations, from management, inventory and booking systems to CRM and employee systems.",
      },
      {
        title: "Website design and development",
        description:
          "Responsive, fast websites, client portals and dashboards that present your business clearly and make it easy for customers to contact you.",
      },
      {
        title: "Mobile applications",
        description:
          "Mobile apps that connect to your systems, delivered where capability and scope allow, so customers or staff can book, order or capture data on the go.",
      },
      {
        title: "E-commerce and payment integration",
        description:
          "Online stores with product, order and payment management, connected to gateways such as PayFast so customers can pay securely.",
      },
      {
        title: "API development and integration",
        description:
          "REST API integration, third-party connections, authentication flows and secure data exchange between your systems and payment, messaging or mapping services.",
      },
      {
        title: "Database design and workflow automation",
        description:
          "Database design, data modelling and queries, plus automation of repetitive tasks, notifications and approvals between your systems.",
      },
      {
        title: "Software testing and quality assurance",
        description:
          "Structured testing before and after release to find bugs, broken flows and security gaps, with clear reports your developers can act on.",
      },
      {
        title: "Maintenance, hosting and support",
        description:
          "Bug fixes, performance improvements, upgrades and hosting, with ongoing technical support so your software keeps doing its job.",
      },
    ],
  },
  {
    id: "it-support-hardware",
    title: "IT support and hardware",
    icon: "wrench",
    image: "/images/services/it-support-hardware.jpg",
    imageAlt: "Computer keyboard key labelled IT Service",
    summary:
      "Dependable day-to-day support for the computers, devices and systems your team uses, by remote session or on-site visit.",
    bestFor: "Offices, schools, shops and home users who want a reliable technician and fewer interruptions to their work.",
    items: [
      {
        title: "Computer and laptop support",
        description:
          "Troubleshooting, repairs, upgrades and hardware maintenance for desktops and laptops, so people get back to work quickly.",
      },
      {
        title: "Operating system and software setup",
        description:
          "Installing and configuring operating systems, business software and updates correctly from the start.",
      },
      {
        title: "Server, printer and peripheral setup",
        description: "Setting up and maintaining servers, printers and the devices around them.",
      },
      {
        title: "Systems administration",
        description: "User accounts, access management, system configuration, monitoring and routine maintenance.",
      },
      {
        title: "Hardware procurement and supply",
        description:
          "Advice on IT equipment and coordination of purchases, so you get hardware that fits your needs and budget.",
      },
      {
        title: "Data migration and backup assistance",
        description: "Moving your data to new devices or systems safely, and setting up backups to protect it.",
      },
      {
        title: "Preventative maintenance and support plans",
        description:
          "Regular checks that catch problems early, with remote and on-site support under an agreed support plan.",
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity and network protection",
    icon: "shield",
    image: "/images/services/cybersecurity.jpg",
    imageAlt: "Laptop and tablet showing backup and recovery",
    summary:
      "Practical protection for your network, devices, data and people, explained in plain language and prioritised by real risk.",
    bestFor:
      "Businesses that handle customer data, rely on email and cloud tools, or want to reduce the risk of a breach or ransomware attack.",
    items: [
      {
        title: "Firewall installation and administration",
        description:
          "Selecting, installing, configuring and administering firewalls that control what enters and leaves your network.",
      },
      {
        title: "Network security and vulnerability assessments",
        description:
          "Reviews of your network, systems and websites to find weaknesses, with a plain-language report that ranks the risks and shows what to fix first.",
      },
      {
        title: "Endpoint protection and antivirus management",
        description: "Protection and policies on your computers and devices, kept updated and monitored.",
      },
      {
        title: "VPN setup and secure remote access",
        description: "Secure connections so your staff can work remotely without exposing your systems.",
      },
      {
        title: "Security policies and awareness training",
        description:
          "Clear security policies and practical training that teach staff to spot phishing, scams and unsafe links.",
      },
      {
        title: "Backup and disaster recovery planning",
        description:
          "Regular backups, tested recovery steps and continuity planning, so you can get back online after ransomware, hardware failure or human error.",
      },
      {
        title: "Incident response coordination",
        description:
          "Guidance and coordination when something goes wrong: contain the problem, recover and learn from it.",
      },
      {
        title: "Email security and POPIA guidance",
        description:
          "Protecting business email from spam and spoofing, and technical guidance on POPIA requirements such as access control and breach handling. We give technical guidance and are not a law firm.",
      },
    ],
  },
  {
    id: "cloud-aws",
    title: "Cloud computing and AWS",
    icon: "cloud",
    image: "/images/services/cloud-aws.jpg",
    imageAlt: "Cloud icon over a glowing global network",
    summary:
      "We help you adopt cloud technology and keep your systems deployed, secured and monitored on Amazon Web Services.",
    bestFor: "Organisations moving applications or data to the cloud, and teams running web applications that must stay online.",
    items: [
      {
        title: "AWS environment setup and deployment",
        description: "Setting up and configuring AWS, deploying applications and giving practical operational guidance.",
      },
      {
        title: "Cloud migration support",
        description:
          "Planning and assisting with moving applications, data or workloads to the cloud with minimal disruption.",
      },
      {
        title: "Cloud storage and database services",
        description: "Secure storage and managed databases for your files, applications and records.",
      },
      {
        title: "Cloud security and access",
        description: "Identity and access management, permissions and secure configuration of cloud resources.",
      },
      {
        title: "Monitoring, backup and recovery",
        description: "Monitoring setup, scheduled backups and recovery planning for your cloud resources.",
      },
      {
        title: "Cost review and optimisation",
        description: "Reviewing resource usage to find savings and avoid surprise bills.",
      },
      {
        title: "Managed cloud administration",
        description: "Ongoing administration, updates and support so your cloud environment stays healthy.",
      },
    ],
  },
  {
    id: "network-infrastructure",
    title: "Network and IT infrastructure",
    icon: "network",
    image: "/images/services/network-infrastructure.jpg",
    imageAlt: "Network cables connected to a switch",
    summary:
      "Reliable wired and wireless networks and small-office infrastructure, designed, installed and documented properly.",
    bestFor: "Offices, schools, shops and sites that need dependable connectivity and a network that can grow with them.",
    items: [
      {
        title: "Network design and installation",
        description: "LAN, WAN and business Wi-Fi designed around your premises and the number of people using it.",
      },
      {
        title: "Router, switch and firewall configuration",
        description: "Correct configuration of the equipment that keeps your network running securely.",
      },
      {
        title: "Structured cabling coordination",
        description: "Coordinating cabling work with qualified installers so it is neat, labelled and reliable.",
      },
      {
        title: "Troubleshooting and performance optimisation",
        description: "Finding and fixing slow, unstable or dropping connections.",
      },
      {
        title: "Server room and small office setup",
        description: "Setting up server rooms, racks and small office infrastructure.",
      },
      {
        title: "Network monitoring and documentation",
        description: "Monitoring your network and keeping up-to-date records of how it is built.",
      },
    ],
  },
  {
    id: "it-consultancy",
    title: "IT consultancy and digital transformation",
    icon: "bulb",
    image: "/images/services/it-consultancy.jpg",
    imageAlt: "Laptop on a desk in a bright office",
    summary:
      "Independent advice so you choose the right technology, plus help moving manual processes onto digital tools.",
    bestFor: "Owners and managers who are unsure what to buy, build or fix, and teams going digital for the first time.",
    items: [
      {
        title: "IT assessments and technology roadmaps",
        description: "An independent review of what you use today, followed by a practical roadmap and budget.",
      },
      {
        title: "IT procurement advice and vendor coordination",
        description: "Impartial guidance on what to buy, and coordination with suppliers on your behalf.",
      },
      {
        title: "Business process digitisation and automation",
        description:
          "Moving paper and spreadsheet processes to digital tools in stages, so each step delivers value before the next begins.",
      },
      {
        title: "IT policies, procedures and documentation",
        description: "Writing the policies, procedures and records every business should have.",
      },
      {
        title: "Technology implementation planning",
        description: "Project planning and coordination so new systems go live smoothly.",
      },
      {
        title: "Staff and end-user training",
        description: "Hands-on training on the systems we build or set up, and on safe everyday computer use.",
      },
    ],
  },
];

export const additionalServices: AdditionalService[] = [
  {
    title: "Microsoft 365 and business email",
    text: "Microsoft 365, Teams, SharePoint and professional email addresses set up for your team.",
  },
  {
    title: "Domains, hosting and SSL",
    text: "Domain registration, DNS, web hosting and SSL certificates arranged and managed for you.",
  },
  {
    title: "Reporting and analytics",
    text: "Dashboards and reports that turn your business data into clear decisions.",
  },
  {
    title: "CCTV and access control",
    text: "IP cameras and access control, delivered together with qualified partners.",
  },
  {
    title: "Penetration testing",
    text: "Specialist testing delivered by appropriately qualified providers, only with your written authorisation.",
  },
  {
    title: "Advanced data recovery",
    text: "Specialist recovery work delivered by qualified providers when ordinary backups are not enough.",
  },
];

export const partnerNote =
  "Where specialist work is needed, we use vetted partners and tell you clearly who performs each part of the service.";
