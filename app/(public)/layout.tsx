import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/app/Components/layouts/Header";
import Footer from "@/app/Components/layouts/Footer";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover New Humber House Cycle, where classic cycling heritage meets refined modern presentation.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div>
      <Header />
      <div className="px-8 py-6">
        {children}
      </div>
      <Footer />
    </div>
  );
}
