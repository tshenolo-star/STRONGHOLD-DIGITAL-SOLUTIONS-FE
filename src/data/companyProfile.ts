import { site } from "./site";
import { serviceGroups } from "./services";
import { clientSegments } from "./home";

export const companyProfile = {
  title: "Company profile",
  footerText: "Read a short overview of who we are, what we do and how to reach us, or download the profile as a PDF.",
  openLabel: "View company profile",
  downloadLabel: "Download PDF",
  file: "/docs/StrongHold_Digital_Solutions_Company_Profile.pdf",
  downloadName: "StrongHold_Digital_Solutions_Company_Profile.pdf",
  fileNote: "PDF, 11 pages",
  overview: site.description,
  services: serviceGroups.map((group) => group.title),
  clients: clientSegments.map((segment) => segment.title),
  contact: [
    { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Service area", value: site.location },
    { label: "Hours", value: site.hours },
  ],
};
