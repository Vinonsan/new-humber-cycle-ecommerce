import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Service", href: "/service" },
] as const;

const highlights = [
  "Premium bikes and accessories",
  "Fast support for every rider",
  "Trusted quality with modern presentation",
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-theme-border bg-theme-primary text-theme-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:px-12">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-theme-secondary text-sm font-bold uppercase tracking-[0.18em] text-theme-primary">
              NH
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">
                New Humber House
              </p>
              <p className="text-xl font-semibold tracking-tight">Cycle Store</p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-white/72 sm:text-base">
            Built for a modern cycle shop that wants heritage, trust, and premium
            presentation to live together on one clean storefront.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-white/60">
            Quick Links
          </h2>
          <nav className="mt-5 flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-white/78 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.28em] text-white/60">
            Why Riders Return
          </h2>
          <div className="mt-5 flex flex-col gap-3">
            {highlights.map((highlight) => (
              <p
                key={highlight}
                className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm text-white/78"
              >
                {highlight}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-5 text-sm text-white/60 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <p>© 2026 New Humber House Cycle. All rights reserved.</p>
          <p>Designed for riders, commuters, and enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
}
