import type { Metadata } from "next";
import HeroSection from "./_utils/Components/Hero";
import CategoriesSection from "./_utils/Components/CategoriesSection";
import WhyChooseUsSection from "./_utils/Components/WhyChooseUsSection";
import TestimonialsSection from "./_utils/Components/TestimonialsSection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover New Humber House Cycle, where classic cycling heritage meets refined modern presentation.",
};

export default function PublicHomePage() {
  return (
    <main className="flex flex-col gap-16">
<HeroSection />
<CategoriesSection />
<WhyChooseUsSection />
<TestimonialsSection />
    </main>
  );
}
