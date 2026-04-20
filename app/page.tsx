import type { Metadata } from "next";
import PageChildren from "@/app/(public)/_utils/PageChildren";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover New Humber House Cycle, where classic cycling heritage meets refined modern presentation.",
};

export default function HomePage() {
  return <PageChildren />;
}
