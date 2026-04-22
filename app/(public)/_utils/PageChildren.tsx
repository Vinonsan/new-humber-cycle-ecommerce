import HeroSection from "@/app/(public)/_utils/Components/Hero";
import CategoriesSection from "./Components/CategoriesSection";
import WhyChooseUsSection from "./Components/WhyChooseUsSection";
import FloatingCta from "@/app/Components/layouts/FloatingCta";
import TestimonialsSection from "./Components/TestimonialsSection";

export default function PageChildren() {
  return (
    <main className="flex flex-col gap-12">
      <HeroSection />
      <CategoriesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
            <FloatingCta
        badge="About New Humber"
        subtitle="Discover Our Story"
        title="Learn more about the people behind every ride."
        description="Explore the heritage, service values, and workshop expertise that shape New Humber House Cycle and make every customer journey more confident."
        buttonLabel="Go To About"
        href="/about"
        imageSrc="ctasection/about1.png"
        imageAlt="New Humber featured cycle"
      />
    </main>
  );
}
