"use client";
import Image from "next/image";
import Badge from "@/app/Components/Badge";
import Button from "@/app/Components/Button";
import { ShieldCheck, Users, Wrench } from "lucide-react";

export default function HeroSection() {

  const features = [
  {
    id: 1,
    icon: ShieldCheck,
    text: "70+ Years of Trust",
    color: "text-theme-primary",
  },
  {
    id: 2,
    icon: Users,
    text: "Customer Satisfaction",
    color: "text-theme-secondary",
  },
  {
    id: 3,
    icon: Wrench,
    text: "Genuine Parts & Service",
    color: "text-theme-primary",
  },
];

  return (
    <section >
      <div className="grid min-h-screen  items-start  lg:grid-cols-2 ">
        <div className="flex flex-col gap-6 w-full">
          <Badge showDot variant="soft" tone="primary" className="inline-flex w-fit px-4 py-1.5 rounded-full">
            New Humber House Cycle
          </Badge>

          <h1 className="text-3xl font-bold leading-tight text-theme-primary md:text-4xl lg:text-5xl">
            Buy, Build & Customize Your 
            <span className="text-theme-secondary">
               Perfect Cycle
            </span>
          </h1>

          <p className="text-base leading-8 text-theme-text-muted md:text-lg">
            Discover premium cycles, genuine spare parts, and accessories for every ride. 
  Buy complete bikes or customize your own with high-quality components. 
  Built for performance, comfort, and long-lasting durability.
          </p>

          <div className="flex w-full flex-col md:flex-row gap-4">
            <Button tone="primary" variant="solid" rounded="lg">
              Shop Now
            </Button>
            <Button tone="secondary" variant="solid" rounded="lg">
              Build Your Cycle
            </Button>
          </div>

    <div className="flex flex-wrap items-center gap-6">
  {features.map((item) => {
    const Icon = item.icon;

    return (
      <div key={item.id} className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-full border border-theme-border bg-theme-surface-muted  ${item.color}`}>
          <Icon size={16} />
        </div>
        <p className="text-xs font-medium text-theme-text-muted md:text-xs">
          {item.text}
        </p>
      </div>
    );
  })}
</div>

        </div>

          <div className="flex w-full items-center justify-center ">
            <Image
              src="/herosectiontwo.png"
              alt="hero section"
              width={600}
              height={400}
              className="object-contain transition-all duration-300"
              priority
            />
          </div>

        </div>

    </section>
  );
}
