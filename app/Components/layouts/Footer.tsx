import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  FactoryIcon,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Services", href: "/service" },
];

const categories = [
  "Mountain Bikes",
  "Road Bikes",
  "Electric Cycles",
  "Spare Parts",
  "Accessories",
];

export default function Footer() {
  return (
    <footer className="bg-theme-primary text-theme-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-5 lg:px-12">
        
        {/* Logo + Description (2 columns) */}
        <div className="lg:col-span-2 space-y-5">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo/logo.png" 
              alt="New Humber House Cycle"
              width={50}
              height={50}
              className="object-contain"
            />
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-white/60">
                New Humber House
              </p>
              <p className="text-lg font-semibold">Cycle Store</p>
            </div>
          </div>

          <p className="text-sm leading-7 text-white/70">
            Trusted cycle shop with quality bicycles, genuine spare parts,
            and expert repair services. Serving riders across Sri Lanka
            with reliability and experience.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a className="p-2 rounded-full bg-white/10 hover:bg-theme-secondary transition">
              <FactoryIcon size={18} />
            </a>
            <a className="p-2 rounded-full bg-white/10 hover:bg-theme-secondary transition">
              <FactoryIcon size={18} />
            </a>
            <a className="p-2 rounded-full bg-white/10 hover:bg-theme-secondary transition">
              <FactoryIcon size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-white/75 hover:text-theme-secondary transition"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
            Contact
          </h3>

          <div className="mt-5 space-y-4 text-sm text-white/75">
            <div className="flex items-start gap-3">
              <MapPin size={18} />
              <p>18, St. Joseph Street, Colombo 14</p>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <p>0114 614607</p>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <p>halis0301@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
            Popular Categories
          </h3>

          <ul className="mt-5 space-y-3">
            {categories.map((item) => (
              <li key={item}>
                <span className="text-sm text-white/75 hover:text-theme-secondary cursor-pointer transition">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm text-white/60 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          
          <p>© 2026 New Humber House Cycle. All rights reserved.</p>

          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-theme-secondary transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-theme-secondary transition">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}