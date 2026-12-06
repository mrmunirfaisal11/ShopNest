import { Suspense } from "react";
import "./globals.css";
import StoreProvider from "./StoreProvider";
import { ToastProvider } from "@/components/ToastProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "ShopNest — Everyday essentials, thoughtfully selected",
    template: "%s | ShopNest",
  },
  description:
    "ShopNest is a modern e-commerce store for everyday essentials with secure checkout, cash on delivery and nationwide shipping in Pakistan.",
  applicationName: "ShopNest",
  keywords: ["ShopNest", "ecommerce", "Pakistan", "online shopping"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-[#f7f4ee] text-[#0b1220]">
        <StoreProvider>
          <ToastProvider>
            <Suspense
              fallback={
                <div
                  className="h-16 border-b border-white/10 bg-[#0b1220]"
                  aria-hidden="true"
                />
              }
            >
              <Navbar />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
