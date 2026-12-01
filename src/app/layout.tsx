
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import ScrollReveal from "@/components/common/ScrollReveal";
import { images } from "@/data/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "StrongHold Digital Solutions | IT Services South Africa",
    template: `%s | ${site.name}`,
  },

  description:
    "StrongHold Digital Solutions provides professional IT support, cybersecurity, software development, web applications, network infrastructure and AWS cloud solutions for businesses in the Vaal, Johannesburg and across South Africa.",

  keywords: [
    "StrongHold Digital Solutions",
    "IT services Vaal",
    "IT company Vaal",
    "IT support Vaal",
    "IT support Johannesburg",
    "IT services Gauteng",
    "IT company Gauteng",
    "computer support services",
    "business IT solutions",
    "managed IT support",
    "cybersecurity services Vaal",
    "cybersecurity solutions",
    "firewall configuration",
    "network installation and support",
    "network infrastructure services",
    "software development Vaal",
    "custom software development",
    "web application development",
    "web development Vaal",
    "API development services",
    "system integration services",
    "AWS cloud services",
    "cloud computing solutions",
    "IT infrastructure management",
    "business automation solutions",
    "technology consulting Vaal",
    "small business IT support",
    "digital solutions Vaal",
  ],

  icons: {
    icon: images.logoMark.src,
  },

  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: site.name,
    title: "StrongHold Digital Solutions | IT Services South Africa",
    description:
      "Reliable IT support, cybersecurity, software development, networking and cloud solutions for businesses in the Vaal and Johannesburg.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>

        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollReveal />
      </body>
    </html>
  );
}
