import mjml2html from "mjml";
import { site } from "@/data/site";

export interface StrongHoldEmailOptions {
  previewText: string;
  heading: string;
  bodyMjml: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const BRAND_NAME = site.name;
const BRAND_DARK = "#071A3D";
const BRAND_ACCENT = "#0FA9A6";
const BRAND_LINK = "#08716F";
const BG_NEUTRAL = "#F3F7F9";
const LINE = "#DCE6EA";

export const escapeHtml = (input: string): string =>
  input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const field = (label: string, value: string) => `
    <mj-text font-size="12px" font-weight="600" color="${BRAND_DARK}" text-transform="uppercase" letter-spacing="0.5px" padding-bottom="4px" font-family="monospace">
        ${escapeHtml(label)}
    </mj-text>
    <mj-text font-size="16px" color="#1F2937" padding-bottom="20px">
        ${escapeHtml(value).replace(/\r?\n/g, "<br/>")}
    </mj-text>`;

export const renderParagraphs = (text: string): string =>
  escapeHtml(text)
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.replace(/\r?\n/g, "<br/>"))
    .map((paragraph) => `<mj-text padding-bottom="12px" color="#4B5563">${paragraph}</mj-text>`)
    .join("");

export async function renderStrongHoldEmail(options: StrongHoldEmailOptions): Promise<string> {
  const year = new Date().getFullYear();
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const logoUrl = `${siteUrl}/images/logo-email.png`;
  const heading = escapeHtml(options.heading);
  const previewText = escapeHtml(options.previewText);

  const ctaSection =
    options.ctaLabel && options.ctaHref
      ? `
        <mj-section background-color="#FFFFFF" padding="16px 0 0 0">
            <mj-column>
                <mj-button background-color="${BRAND_DARK}" color="#FFFFFF" font-weight="600" border-radius="8px" href="${escapeHtml(options.ctaHref)}" padding="12px 25px" inner-padding="12px 24px" align="left">
                    ${escapeHtml(options.ctaLabel)}
                </mj-button>
            </mj-column>
        </mj-section>`
      : "";

  const mjml = `
<mjml>
    <mj-head>
        <mj-title>${heading} - ${escapeHtml(BRAND_NAME)}</mj-title>
        <mj-preview>${previewText}</mj-preview>
        <mj-raw>
            <meta name="color-scheme" content="light only" />
            <meta name="supported-color-schemes" content="light only" />
        </mj-raw>
        <mj-attributes>
            <mj-all font-family="Arial, Helvetica, sans-serif" />
            <mj-text color="#1F2937" font-size="15px" line-height="1.6" />
            <mj-section padding="0" />
        </mj-attributes>
        <mj-style inline="inline">
            a { color: ${BRAND_LINK}; text-decoration: none; }
        </mj-style>
    </mj-head>
    <mj-body background-color="#F4F5F7" width="600px">

        <mj-section background-color="#FFFFFF" padding="24px 32px" border-bottom="4px solid ${BRAND_ACCENT}">
            <mj-column>
                <mj-image src="${logoUrl}" alt="${escapeHtml(BRAND_NAME)}" href="${siteUrl}" width="220px" align="left" padding="0 25px" />
            </mj-column>
        </mj-section>

        <mj-section background-color="#FFFFFF" padding="32px 32px 40px 32px">
            <mj-column>
                <mj-text align="left" font-size="20px" font-weight="700" color="${BRAND_DARK}" padding-bottom="24px">
                    ${heading}
                </mj-text>
                ${options.bodyMjml}
                ${ctaSection}
            </mj-column>
        </mj-section>

        <mj-section background-color="${BG_NEUTRAL}" padding="24px 32px" border-top="1px solid ${LINE}">
            <mj-column>
                <mj-text align="center" color="#6B7280" font-size="12px" line-height="1.6">
                    ${escapeHtml(BRAND_NAME)} &middot; ${escapeHtml(site.tagline)}
                </mj-text>
                <mj-text align="center" color="#9CA3AF" font-size="11px" line-height="1.5">
                    &copy; ${year} ${escapeHtml(site.legalName)}. <br/>
                    <a href="${siteUrl}" style="color: #9CA3AF; text-decoration: underline;">${escapeHtml(siteUrl)}</a>
                </mj-text>
            </mj-column>
        </mj-section>

    </mj-body>
</mjml>`;

  const result = await mjml2html(mjml, { validationLevel: "soft" });
  return result.html;
}
