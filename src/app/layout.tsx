import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishal Jaga — Data Management & Workflow Automation Expert",
  description: "Portfolio of Vishal Jaga — Data Management & Workflow Automation expert building FMS, MIS, IMS & TMS systems with Google Workspace and Apps Script. Based in Jaipur, Rajasthan.",
  keywords: ["Vishal Jaga", "Data Management", "Workflow Automation", "Google Apps Script", "Google Sheets", "MIS", "FMS", "Google Workspace", "Jaipur"],
  openGraph: {
    title: "Vishal Jaga — Data Management & Workflow Automation",
    description: "Data Management & Workflow Automation Expert | FMS · MIS · IMS · TMS | Google Workspace & Apps Script | Jaipur, RJ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
