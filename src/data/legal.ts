
import { site } from "./site";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  points?: string[];
};

export type LegalDocument = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const termsDocument: LegalDocument = {
  title: "Terms of Service",
  updated: "December 2026",
  intro: `These terms explain how you may use the ${site.name} website and how our services are provided. By using this website or asking us for a quote, you agree to them.`,
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      paragraphs: [
        `This website is operated by ${site.legalName}, trading as ${site.name}, based in the Vaal, South Africa. You can reach us at ${site.email} or on ${site.phone}.`,
      ],
    },
    {
      id: "using-the-website",
      heading: "Using this website",
      points: [
        "The information on this website is general and is provided to help you understand what we offer. It is not a binding offer.",
        "You agree not to misuse the website, attempt to gain unauthorised access to it, or send us harmful or unlawful content.",
        "We may change, suspend or remove any part of the website at any time without notice.",
      ],
    },
    {
      id: "our-services",
      heading: "Our services",
      paragraphs: [
        "Our services are provided under a written quote, proposal or agreement that sets out the scope, deliverables, costs, timing and any exclusions. If something is not in that document, it is not part of the service until we agree it in writing.",
      ],
      points: [
        "Quotes are valid for the period stated on the quote.",
        "Changes to the agreed scope may change the price and the timeline, and will be agreed in writing first.",
        "Some services, such as penetration testing, CCTV installation or hardware supply, may be delivered with qualified partners. We will tell you clearly when this applies.",
      ],
    },
    {
      id: "access-and-authorisation",
      heading: "Access to your systems",
      paragraphs: [
        "We only access your systems, accounts and data with your written authorisation and for the agreed scope. You are responsible for making sure you are entitled to give us that access, and for keeping your own login details secure.",
      ],
    },
    {
      id: "free-check",
      heading: "Free IT and security check",
      paragraphs: [
        "The free IT and security check is an initial review based on the information and access you give us. It highlights the main risks and quick wins that we can see. It is not a full audit, a penetration test or a guarantee that your systems are secure.",
      ],
    },
    {
      id: "payment",
      heading: "Fees and payment",
      paragraphs: [
        "Fees, deposits, payment milestones, payment terms, recurring support charges and applicable cancellation terms will be set out in the quote or written agreement. Invoices are payable by the due date shown on the invoice.",
        "Where applicable, work may commence after the required deposit or initial payment has been received. We may suspend work or services for overdue payments after providing reasonable notice, subject to applicable law and the terms of the relevant agreement.",
        "Any cancellation, refund or termination arrangements will be governed by the applicable quote, agreement and law.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "Intellectual property",
      paragraphs: [
        "The content, logo and design of this website belong to us or our licensors and may not be copied or reused without permission. Ownership and permitted use of project-specific deliverables, software, source code, documentation and other work created for a client will be set out in the applicable written quote, proposal or agreement.",
        "Unless otherwise agreed in writing, we retain ownership of our pre-existing tools, libraries, frameworks, templates, methodologies, know-how and reusable components. Third-party software and open-source components remain subject to their respective licences.",
      ],
    },
    {
      id: "liability",
      heading: "Limitation of liability",
      paragraphs: [
        "We take care to deliver our services with reasonable skill and care. To the extent the law allows, we are not liable for indirect or consequential loss, loss of profit or loss of data that could have been prevented by keeping proper backups. Our total liability for any claim is limited to the fees you paid us for the service the claim relates to. Nothing in these terms limits any right you have under South African consumer law that cannot be limited.",
      ],
    },
    {
      id: "third-parties",
      heading: "Third-party links and services",
      paragraphs: [
        "This website may link to other websites, and our services may use third-party platforms such as cloud, email or payment providers. We are not responsible for their content, availability or terms.",
      ],
    },
    {
      id: "privacy",
      heading: "Privacy",
      paragraphs: [
        "How we collect and use personal information is explained in our Privacy Policy, which forms part of these terms.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these website terms from time to time. Updated terms will be published on this page with a revised date. Changes to terms governing an existing client engagement will be communicated and agreed where required by the applicable agreement or law.",
      ],
    },
    {
      id: "law",
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of the Republic of South Africa, and the South African courts have jurisdiction over any dispute that arises from them.",
      ],
    },
    {
      id: "contact",
      heading: "Contact us",
      paragraphs: [`Questions about these terms can be sent to ${site.email}.`],
    },
  ],
};

export const privacyDocument: LegalDocument = {
  title: "Privacy Policy",
  updated: "December 2026",
  intro: `${site.name} respects your privacy. This policy explains what personal information we collect, why we collect it and how we protect it, in line with the Protection of Personal Information Act, 2013 (POPIA).`,
  sections: [
    {
      id: "responsible-party",
      heading: "Who is responsible for your information",
      paragraphs: [
        `${site.legalName}, trading as ${site.name}, is the responsible party for personal information collected through this website. You can contact us at ${site.email} or on ${site.phone}.`,
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      paragraphs: [
        "We only collect what we need to respond to you and deliver our services:",
      ],
      points: [
        "Contact details you give us in the contact or quote forms, such as your name, email address and phone number.",
        "The details of your enquiry, such as the service you are interested in, your company, your business type and the message you write.",
        "Information you share while we work with you, such as system details needed to deliver an agreed service.",
        "Technical information that your browser sends to our hosting provider when you visit the website, such as your IP address and the pages you request.",
      ],
    },
    {
      id: "why-we-collect",
      heading: "Why we use it",
      points: [
        "To reply to your message and send you a quote or proposal.",
        "To deliver and support the services you ask for.",
        "To keep our website and systems secure and prevent abuse such as spam.",
        "To meet our legal and accounting obligations.",
      ],
      paragraphs: [
        "We do not sell your personal information and we do not use it for unrelated marketing without your consent.",
      ],
    },
    {
      id: "how-it-is-handled",
      heading: "How your information is handled",
      paragraphs: [
        "Information submitted through our website forms is processed to enable us to respond to your enquiry. We use hosting, email delivery and other service providers where necessary to operate our website and provide our services. These providers may process personal information on our behalf, subject to appropriate safeguards and applicable law. Some providers may process or store information outside South Africa, where applicable cross-border processing requirements will be considered.",
      ],
    },
    {
      id: "cookies",
      heading: "Cookies and tracking",
      paragraphs: [
        "Our website may use cookies or similar technologies necessary for its operation. If we introduce analytics, advertising or other tracking technologies, we will update this policy to explain their use and any applicable choices available to visitors.",
      ],
    },
    {
      id: "security",
      heading: "How we protect it",
      paragraphs: [
        "We use reasonable technical and organisational measures to protect personal information from loss, misuse and unauthorised access, including access control, secure connections and limiting who in our team can see it. No system is completely secure, and we will notify you and the Information Regulator where the law requires us to when a security breach affects your information.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      paragraphs: [
        "We keep enquiries and client records only for as long as we need them to deal with your request, deliver the service, or meet legal and accounting requirements. After that we delete or anonymise them.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      paragraphs: ["Under POPIA you may:"],
      points: [
        "Request confirmation of whether we hold personal information about you and, where permitted by law, request access to that information.",
        "Request correction or deletion of personal information that is inaccurate, incomplete, outdated, misleading or unlawfully obtained, or that we are no longer authorised to retain.",
        "Object to processing where permitted by POPIA, or withdraw consent where processing is based on consent.",
        "Request information about the identity of third parties who have received your personal information, where permitted by law.",
        "Lodge a complaint with the Information Regulator of South Africa if you believe your personal information has been handled unlawfully.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      paragraphs: [
        "Our website and services are primarily intended for businesses and adults. We do not knowingly collect personal information from children unless permitted by law and where the required safeguards or consent are in place.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
      ],
    },
    {
      id: "contact",
      heading: "Contact us about your information",
      paragraphs: [
        `To exercise your rights or ask a question about this policy, email ${site.email}. Please include your name and enough detail for us to find your information.`,
      ],
    },
  ],
};
