import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "EliteERP — WhatsApp Agent Workspace",
  description:
    "EliteERP Enterprise WhatsApp Communications — Agent Workspace, Supervisor Dashboard, System Health Hub, and Audit & QA Explorer.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden bg-[#f5f7fa] text-slate-900 selection:bg-[#e6f4f1] selection:text-[#0f766e]">
        {children}
      </body>
    </html>
  );
}
