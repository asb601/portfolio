import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#111016" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  title: "A Sai Bharath — AI Backend Engineer",
  description:
    "AI backend engineer building production LLM systems: RAG pipelines, hybrid retrieval and agent workflows.",
  keywords: [
    "AI Backend Engineer",
    "LLM systems",
    "RAG pipelines",
    "agentic workflows",
    "FastAPI",
    "LangGraph",
    "Python",
    "Hyderabad",
  ],
  authors: [{ name: "A Sai Bharath" }],
  openGraph: {
    title: "A Sai Bharath — AI Backend Engineer",
    description:
      "AI backend engineer building production LLM systems: RAG pipelines, hybrid retrieval and agent workflows.",
    url: "https://portfolio.codeen.in.net",
    siteName: "A Sai Bharath",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A Sai Bharath — AI Backend Engineer",
    description:
      "AI backend engineer building production LLM systems: RAG pipelines, hybrid retrieval and agent workflows.",
  },
};

// Runs before paint so a saved or system dark theme never flashes light.
const THEME_INIT = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
