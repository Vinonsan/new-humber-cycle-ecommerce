import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

type Feature = {
  title: string;
  description: string;
  Icon: ComponentType<IconProps>;
};

function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 3 5.5 5.5v5.8c0 4.1 2.6 7.8 6.5 9.7 3.9-1.9 6.5-5.6 6.5-9.7V5.5L12 3Z" />
      <path d="m9.5 12 1.7 1.7 3.8-4.2" />
    </svg>
  );
}

function TruckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M3 7h10v8H3zM13 10h4l3 3v2h-7z" />
      <circle cx="7.5" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </svg>
  );
}

function WrenchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="m14.5 6.5 3-3a3 3 0 0 1 3 3l-3 3" />
      <path d="m13 8-8.5 8.5a2.12 2.12 0 1 0 3 3L16 11" />
      <path d="m11 5 8 8" />
    </svg>
  );
}

function HeadsetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-2v-6h4" />
      <path d="M4 13v4a2 2 0 0 0 2 2h2v-6H4" />
      <path d="M10 19h4" />
    </svg>
  );
}

const features: Feature[] = [
  {
    title: "Trusted Quality",
    description:
      "Every collection is presented with a premium standard that helps shoppers feel confident before they ever add to cart.",
    Icon: ShieldIcon,
  },
  {
    title: "Fast Delivery",
    description:
      "Designed for stores that want to highlight reliable shipping, quick dispatch, and fulfillment transparency.",
    Icon: TruckIcon,
  },
  {
    title: "Workshop Expertise",
    description:
      "From new builds to upgrades, your catalog can spotlight technical know-how and service-driven support.",
    Icon: WrenchIcon,
  },
  {
    title: "Responsive Support",
    description:
      "Feature customer care, consultation, and after-sales guidance to turn first-time buyers into repeat customers.",
    Icon: HeadsetIcon,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="overflow-hidden rounded-[2.25rem] border border-theme-border bg-[linear-gradient(135deg,rgba(18,28,52,0.98),rgba(29,78,216,0.88))] px-6 py-10 text-white shadow-[0_28px_80px_rgba(var(--theme-shadow)/0.22)] sm:px-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/70">
              Why Choose Us
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              A shop experience built on trust, speed, and rider-first service.
            </h2>
            <p className="mt-4 text-base leading-8 text-white/78 sm:text-lg">
              This section gives your homepage a strong trust layer with concise
              value points that work well for bicycles, parts, accessories, and
              service-led commerce.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="rounded-[1.75rem] border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/14 text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/78">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
