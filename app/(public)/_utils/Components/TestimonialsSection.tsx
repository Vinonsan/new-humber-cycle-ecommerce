import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

type Testimonial = {
  name: string;
  location: string;
  review: string;
  rating: number;
};

function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m12 2.75 2.84 5.76 6.35.92-4.6 4.49 1.09 6.33L12 17.27l-5.68 2.98 1.08-6.33-4.59-4.49 6.34-.92L12 2.75Z" />
    </svg>
  );
}

const testimonials: Testimonial[] = [
  {
    name: "Nimal Perera",
    location: "Colombo",
    review:
      "The ordering experience felt premium from start to finish, and the cycle arrived exactly as described with excellent finishing quality.",
    rating: 5,
  },
  {
    name: "Ayesha Fernando",
    location: "Kandy",
    review:
      "I loved how easy it was to compare options and accessories. The site made it simple to choose the right bike for daily commuting.",
    rating: 5,
  },
  {
    name: "Rizwan Hameed",
    location: "Galle",
    review:
      "Support was quick, helpful, and genuinely knowledgeable. It felt more like buying from specialists than browsing a generic store.",
    rating: 4,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-theme-surface-muted py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-theme-secondary">
            Customer Voices
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-theme-primary sm:text-4xl">
            Social proof that helps shoppers feel ready to buy.
          </h2>
          <p className="mt-4 text-base leading-8 text-theme-text-muted sm:text-lg">
            A polished testimonial row adds warmth, credibility, and a strong
            human layer to a modern eCommerce homepage.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map(({ name, location, review, rating }) => (
            <article
              key={name}
              className="flex h-full flex-col rounded-[2rem] border border-theme-border bg-theme-surface p-7 shadow-[0_18px_48px_rgba(var(--theme-shadow)/0.08)]"
            >
              <div className="flex items-center gap-1 text-theme-secondary">
                {Array.from({ length: 5 }, (_, index) => (
                  <StarIcon
                    key={`${name}-${index + 1}`}
                    className={`h-5 w-5 ${
                      index < rating ? "opacity-100" : "opacity-20"
                    }`}
                  />
                ))}
              </div>

              <p className="mt-6 flex-1 text-base leading-8 text-theme-text-muted">
                “{review}”
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-theme-border pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-theme-primary text-sm font-semibold uppercase tracking-[0.14em] text-theme-surface">
                  {name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-theme-primary">
                    {name}
                  </h3>
                  <p className="text-sm text-theme-text-soft">{location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
