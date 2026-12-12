import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
export const metadata: Metadata = {
  title: "HCDC | Smart Campus Navigation",
  description: "Find your way around Holy Cross of Davao College.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<footer className="footer">HOLY CROSS OF DAVAO COLLEGE · SMART CAMPUS NAVIGATION</footer></body></html>;
}