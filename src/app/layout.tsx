import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KSI Football Club | International Scouting Centre",
  description: "Discover KSI Football Club, explore player records and watch the Country Cup highlights.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
