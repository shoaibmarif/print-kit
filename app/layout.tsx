import "#shared/ui/styles.css";
import type { CSSProperties, ReactNode } from "react";
import { Inter, Poppins } from "next/font/google";
import { SiteLayout } from "#shared/ui";
import { site } from "../site.config";

// Downloaded at build time and served from this site (no request to Google at runtime).
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Poppins({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display", display: "swap" });

// Set on <html> so the derived hover/soft colours in styles.css follow this project's colour.
const theme = site.theme ? ({ "--tk-brand": site.theme.accent } as CSSProperties) : undefined;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} style={theme}>
      <head>
        {/* Google Tag Manager (loads on every visit, no consent gate: owner decision). */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WCZFZ7F4"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />
      </head>
      <body>
        <SiteLayout site={site}>{children}</SiteLayout>
      </body>
    </html>
  );
}
