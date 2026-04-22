import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

type Category = {
  title: string;
  description: string;
  accentClassName: string;
  Icon: ComponentType<IconProps>;
};

function MountainBikeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="6" cy="17" r="3.5" />
      <circle cx="18" cy="17" r="3.5" />
      <path d="M10 7h4l-2.2 4.6M8.5 10.5 6 17m8-10 4 10M9.5 10.5h5.2M12 7l-1.5-2" />
    </svg>
  );
}

function HelmetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M4 13a8 8 0 1 1 16 0v1H4v-1Z" />
      <path d="M8 14v2.5a2.5 2.5 0 0 0 5 0V14" />
      <path d="M14 8.5h4" />
    </svg>
  );
}

function WheelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M12 4v6m0 4v6m8-8h-6M10 12H4m13.66-5.66-4.24 4.24m-2.84 2.84-4.24 4.24m11.32 0-4.24-4.24m-2.84-2.84L6.34 6.34" />
    </svg>
  );
}

function ElectricIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m13 3-5 8h4l-1 10 5-8h-4l1-10Z" />
    </svg>
  );
}

const categories: Category[] = [
  {
    title: "Performance Bikes",
    description:
      "Road, mountain, and hybrid cycles designed for speed, control, and all-day comfort.",
    accentClassName:
      "from-theme-primary/14 via-theme-primary/6 to-transparent",
    Icon: MountainBikeIcon,
  },
  {
    title: "Rider Essentials",
    description:
      "Helmets, gloves, and protection gear selected to keep every ride safer and more confident.",
    accentClassName:
      "from-theme-secondary/18 via-theme-secondary/8 to-transparent",
    Icon: HelmetIcon,
  },
  {
    title: "Parts & Upgrades",
    description:
      "Trusted wheels, tires, drivetrains, and workshop-ready components for every build.",
    accentClassName:
      "from-emerald-500/18 via-emerald-500/8 to-transparent",
    Icon: WheelIcon,
  },
  {
    title: "Electric Mobility",
    description:
      "Modern e-bikes and smart commuting options that blend efficiency with everyday utility.",
    accentClassName:
      "from-sky-500/18 via-sky-500/8 to-transparent",
    Icon: ElectricIcon,
  },
];

export default function CategoriesSection() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-theme-secondary">
            Shop by Category
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-theme-primary sm:text-4xl">
            Explore the essentials for every type of rider.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-theme-text-muted sm:text-lg">
            Build a homepage flow that quickly guides shoppers into the collections
            they care about most, from premium bikes to accessories and upgrades.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map(({ title, description, accentClassName, Icon }) => (
            <article
              key={title}
              className="group overflow-hidden rounded-[2rem] border border-theme-border bg-theme-surface shadow-[0_18px_50px_rgba(var(--theme-shadow)/0.08)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className={`relative h-40 bg-gradient-to-br ${accentClassName}`}>
                <div className="absolute inset-x-6 top-6">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white/80 text-theme-primary shadow-sm backdrop-blur-sm">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>
                <div className="absolute bottom-5 right-5 h-20 w-20 rounded-full border border-white/50 bg-white/30 blur-[1px]" />
                <div className="absolute bottom-8 left-6 text-sm font-medium tracking-[0.16em] text-theme-primary/70 uppercase">
                  Curated Collection
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold tracking-tight text-theme-primary">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-theme-text-muted">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
