import type { ReactNode } from "react";
import Header from "@/app/Components/layouts/Header";
import Footer from "@/app/Components/layouts/Footer";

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
