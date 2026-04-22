import Heading from "@/app/Components/Heading";
import {
  BadgeCheck,
  Boxes,
  Headphones,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";

const features = [
  {
    title: "Trusted Quality",
    description: "Premium cycles and genuine spare parts you can trust.",
    icon: ShieldCheck,
    color: "text-theme-primary",
  },
  {
    title: "Fast Delivery",
    description: "Quick and reliable delivery across Sri Lanka.",
    icon: Truck,
    color: "text-theme-secondary",
  },
  {
    title: "Workshop Expertise",
    description: "Professional repair and technical support.",
    icon: Wrench,
    color: "text-theme-primary",
  },
  {
    title: "Customer Support",
    description: "Friendly service and guidance for every rider.",
    icon: Headphones,
    color: "text-theme-secondary",
  },
  {
    title: "Affordable Pricing",
    description: "Best value cycles and parts at great prices.",
    icon: BadgeCheck,
    color: "text-theme-primary",
  },
  {
    title: "Wide Range",
    description: "Bikes, parts, and accessories for all riders.",
    icon: Boxes,
    color: "text-theme-secondary",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section>
      <div className="flex flex-col gap-8">
        <Heading
          subtitle="Why Choose Us"
          align="center"
          title="Built on Trust & "
          accentTitle="Experience"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-theme-border  p-6  transition duration-300 hover:-translate-y-1 hover:shadow-theme-shadow-hover"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-theme-secondary opacity-0 transition duration-300 group-hover:opacity-100" />

                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-theme-border bg-theme-surface-muted transition duration-300 group-hover:scale-105 ${item.color}`}
                >
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-semibold text-theme-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-theme-text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}