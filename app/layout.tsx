import "../styles/globals.css";
import { ReactNode } from "react";
import Navbar from "../components/navbar/Navbar";
import Shell from "../components/layout/Shell";

export const metadata = {
  title: "DealPulse-G Lite",
  description: "Local AI sales intelligence dashboard"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
