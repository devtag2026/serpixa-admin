import { Inter } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/lib/react-query-provider";
import ToastProvider from "@/lib/toastProvider";
import { I18nProvider } from "@/i18n/context";
import { defaultLocale } from "@/i18n/config";
import DashboardBackground from "@/components/layout/DashboardBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Serpixa Admin",
  description: "Serpixa Admin Panel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased relative`}
      >
        <DashboardBackground />
        <div className="relative z-10">
        <I18nProvider locale={defaultLocale}>
          <ReactQueryProvider>
            <ToastProvider />
            {children}
          </ReactQueryProvider>
        </I18nProvider>
        </div>
      </body>
    </html>
  );
}
