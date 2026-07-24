import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

// Import global helper elements
import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollToTop from "@/components/ui/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "QCNEST | Independent Building Quality Inspection & Snagging Services",
  description:
    "QCNEST provides professional, independent construction quality audits, building handover inspections, waterproofing checks, and snag list management for residential and commercial projects in Hyderabad and across India.",
  keywords: [
    "building inspection",
    "snagging list",
    "construction quality assurance",
    "waterproofing check",
    "home inspection Hyderabad",
    "independent quality check",
    "handover snagging",
  ],
  authors: [{ name: "QCNEST Quality Management" }],
  openGraph: {
    title: "QCNEST | Professional Building Quality Inspection",
    description:
      "Get independent engineering audits, detailed snag reports with photographic evidence, and save lakhs on construction rectifications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
        {/* Scroll Progress Indicator */}
        <ScrollProgress />
        
        {/* Full Page Initial Loader Overlay */}
        <LoadingScreen />
        
        {/* Main Content Layout */}
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        
        {/* Scroll back to top floating button */}
        <ScrollToTop />
      </body>
    </html>
  );
}
