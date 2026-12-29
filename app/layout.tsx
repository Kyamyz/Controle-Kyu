import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KYU CONTROL",
  description: "Personal Android device management dashboard",
  applicationName: "KYU CONTROL"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
