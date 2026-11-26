export type FeatureGroup = { title: string; points: string[] };
export type ProjectRole = { name: string; description: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  type: string;
  status: string;
  tagline: string;
  summary: string;
  overview: string[];
  roles?: ProjectRole[];
  featureGroups: FeatureGroup[];
  image: string;
  imageAlt: string;
};

export const projectCategories = ["Business systems", "Web development", "IoT solutions", "API development"];

export const projects: Project[] = [
  {
    slug: "estatehub",
    title: "EstateHub",
    category: "Business systems",
    type: "Property management system",
    status: "In development",
    tagline: "Run your properties, not your paperwork.",
    summary:
      "A web platform for managing properties, rooms, tenants, room inventory and maintenance, with a separate portal for each type of user.",
    overview: [
      "EstateHub helps property owners and managers keep everything about their buildings in one place. It tracks properties, buildings, floors and rooms, who is staying in each room, what is in the room and what needs fixing.",
      "Each person sees only what they need. The software owner manages property owner accounts, owners see only their own properties, staff see only the properties they are assigned to, and tenants see only their own room.",
      "Historical tenant, assignment, inventory and maintenance records are never permanently deleted, so there is always a trail of what happened and when.",
    ],
    roles: [
      { name: "Super admin", description: "The software owner. Creates property owner accounts and can create and assign properties." },
      { name: "Property owner", description: "Manages only their own properties, buildings, rooms, tenants and staff." },
      { name: "Staff", description: "Works only on the properties assigned to them, with permissions set by the owner." },
      { name: "Tenant", description: "Sees only their own room and the requests linked to it." },
    ],
    featureGroups: [
      {
        title: "Properties and rooms",
        points: [
          "Properties, buildings, floors and rooms",
          "Floor number optional, ground floor by default",
          "Occupancy limits enforced per room",
        ],
      },
      {
        title: "Tenants and leases",
        points: [
          "Tenant records and room assignments",
          "One active room assignment per tenant",
          "Rent, deposit, lease dates and payment frequency",
          "Tenant transfers between rooms",
        ],
      },
      {
        title: "Inventory and inspections",
        points: [
          "Inventory list for every room",
          "Move-in, move-out and routine inspections",
          "Condition recorded at each inspection",
        ],
      },
      {
        title: "Maintenance",
        points: ["Maintenance requests with comments and attachments", "Full status history for every request"],
      },
      {
        title: "Control and oversight",
        points: [
          "Staff permissions grouped by area",
          "Notifications and reports",
          "Audit log of changes",
          "Light, dark and system themes",
        ],
      },
    ],
    image: "/images/projects/estatehub.jpg",
    imageAlt: "Laptop showing a web application on a desk",
  },
  {
    slug: "pos-management-system",
    title: "POS Management System",
    category: "Business systems",
    type: "Desktop application",
    status: "Completed",
    tagline: "Sales, stock and daily reports for a small retailer.",
    summary:
      "A point-of-sale system for a small retail business in the Vaal, built as an Electron and React desktop app.",
    overview: [
      "A desktop POS application built for a small retail business in the Vaal. It manages stock levels, processes sales, prints receipts and generates end-of-day reports.",
      "Because it works offline, the shop can keep trading even when the internet connection drops.",
    ],
    featureGroups: [
      {
        title: "Key features",
        points: [
          "Sales processing",
          "Inventory tracking",
          "Receipt printing",
          "Daily reports",
          "Stock alerts",
          "Offline support",
        ],
      },
    ],
    image: "/images/projects/pos-management-system.jpg",
    imageAlt: "Computer monitors and keyboards at a workstation",
  },
  {
    slug: "business-website-quote-calculator",
    title: "Business website with live quote calculator",
    category: "Web development",
    type: "Business website",
    status: "Live",
    tagline: "A business website that prices a project while the visitor watches.",
    summary:
      "A fully custom business website showcasing services, pricing and portfolio, with a live ZAR pricing calculator, animated hero and contact form.",
    overview: [
      "A custom business website built with performance and design in mind. Visitors can explore the services and portfolio, then use a live pricing calculator that estimates a project in rand.",
      "It was built with Next.js, TypeScript and Tailwind CSS, with a responsive layout and a dark theme.",
    ],
    featureGroups: [
      {
        title: "Key features",
        points: [
          "Live quote calculator",
          "Service filtering",
          "Animated hero",
          "Contact form",
          "Responsive design",
          "Dark theme",
        ],
      },
    ],
    image: "/images/projects/business-website-quote-calculator.jpg",
    imageAlt: "Monitor showing website code",
  },
  {
    slug: "game-night",
    title: "GAME-NIGHT",
    category: "Web development",
    type: "Party game web app",
    status: "Completed",
    tagline: "Party games that run in the browser.",
    summary:
      "A collection of party games for groups, including Number Bomb, Track Attack and Word Scramble, built as a Next.js web app.",
    overview: [
      "GAME-NIGHT is a web app of party games that a group can play together. Games include Number Bomb, Track Attack, a music guessing game with a large South African song list, and Word Scramble.",
      "It shows that we build more than business systems: we make polished, fun and responsive web experiences too.",
    ],
    featureGroups: [
      {
        title: "Key features",
        points: [
          "Number Bomb, Track Attack and Word Scramble games",
          "Music guessing with a large South African song list",
          "Playable on phones and computers",
          "End-of-game challenges",
        ],
      },
    ],
    image: "/images/projects/game-night.jpg",
    imageAlt: "Hands typing at a keyboard with code on screen",
  },
  {
    slug: "iot-sensor-dashboard",
    title: "IoT Sensor Dashboard",
    category: "IoT solutions",
    type: "Real-time monitoring",
    status: "Completed",
    tagline: "Live sensor data with alerts and history.",
    summary:
      "A real-time monitoring dashboard for industrial equipment showing live temperature, pressure and humidity data with alerts and historical charts.",
    overview: [
      "An IoT dashboard built to monitor industrial sensors in real time. It supports multiple device types, threshold alerts and data export, so teams can spot problems before they become failures.",
    ],
    featureGroups: [
      {
        title: "Key features",
        points: [
          "Real-time data",
          "Multi-sensor support",
          "Threshold alerts",
          "Historical charts",
          "CSV export",
          "Mobile responsive",
        ],
      },
    ],
    image: "/images/projects/iot-sensor-dashboard.jpg",
    imageAlt: "Microcontroller board used for IoT sensors",
  },
  {
    slug: "multi-service-api-gateway",
    title: "Multi-Service API Gateway",
    category: "API development",
    type: "Backend infrastructure",
    status: "Completed",
    tagline: "One secure entry point for many services.",
    summary:
      "A centralised REST API gateway integrating PayFast, Google Maps, the WhatsApp Business API and custom authentication for a logistics company.",
    overview: [
      "A robust API gateway serving multiple client applications. It routes, authenticates and rate-limits requests across several third-party services, giving the logistics company a single secure entry point.",
    ],
    featureGroups: [
      {
        title: "Key features",
        points: [
          "JWT authentication",
          "Rate limiting",
          "PayFast integration",
          "WhatsApp notifications",
          "Google Maps routing",
          "Request logging",
        ],
      },
    ],
    image: "/images/projects/multi-service-api-gateway.jpg",
    imageAlt: "Code editor showing API code",
  },
];
