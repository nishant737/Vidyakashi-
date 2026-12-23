import type { Metadata } from "next";
import { Inter, Lexend } from "next/font/google";
import Splash from "@/components/Splash";
import { home, site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const description = home.description;

// Search-console ownership tokens, set in the hosting environment (see SEO-STEPS.md).
const verification = {
  google: process.env.GOOGLE_SITE_VERIFICATION,
  other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Child pages get "Page title | Vidyakashi"; the homepage keeps its own full title.
  title: { default: home.title, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  publisher: site.name,
  category: "education",
  // Let search engines and AI answer engines show full snippets and large image previews.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  verification,
  openGraph: {
    title: "Alva's School Moodbidri: A Parent's Guide | Vidyakashi",
    description,
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Alva's School Moodbidri: A Parent's Guide",
    description,
  },
};

// Runs before first paint so returning pages in a visit never flash the splash.
const splashOncePerVisit = `try{if(sessionStorage.getItem("splash-seen"))document.documentElement.classList.add("no-splash");sessionStorage.setItem("splash-seen","1")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lexend.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <script dangerouslySetInnerHTML={{ __html: splashOncePerVisit }} />
        <Splash />
        <div className="site-enter flex flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
