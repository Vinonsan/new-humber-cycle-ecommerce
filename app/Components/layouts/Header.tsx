"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Button from "@/app/Components/Button";
import Svg from "@/app/Components/Svg";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Service", href: "/service" },
] as const;

type ThemeMode = "light" | "dark";
const CART_LINK = "/cart";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (nextTheme: ThemeMode) => {
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
    };

    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      applyTheme(storedTheme);
    } else {
      applyTheme(mediaQuery.matches ? "dark" : "light");
    }

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      const savedTheme = window.localStorage.getItem("theme");

      if (savedTheme === "dark" || savedTheme === "light") {
        return;
      }

      applyTheme(event.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  function toggleTheme() {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  }

  function isActiveLink(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-theme-border bg-theme-glass backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-8 py-4 ">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-theme-border bg-theme-surface shadow-[0_14px_32px_rgba(var(--theme-shadow)/0.12)]">
            <Image
              src="/logo/logo.png"
              alt="New Humber Cycle house logo"
              width={48}
              height={48}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-lg font-semibold leading-tight tracking-tight text-theme-primary">
              New Humber
            </p>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-theme-secondary">
              Cycle house
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative text-sm font-medium transition-colors duration-200 ${
                isActiveLink(link.href)
                  ? "text-theme-primary"
                  : "text-theme-text-muted hover:text-theme-primary"
              }`}
            >
              {link.label}
              {isActiveLink(link.href) ? (
                <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-theme-secondary" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            tone="neutral"
            variant="soft"
            rounded="full"
            iconOnly
            className="text-theme-primary "
          >
            <Svg
              name={theme === "dark" ? "sun" : "moon"}
              className="h-5 w-5"
              color="currentColor"
            />
          </Button>
          <Button
            asChild
            tone="neutral"
            variant="soft"
            rounded="full"
            iconOnly
            className="text-theme-primary"
          >
            <Link href={CART_LINK} aria-label="Open cart">
              <Svg name="cart" className="h-5 w-5" color="currentColor" />
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            tone="neutral"
            variant="soft"
            rounded="full"
            iconOnly
            size="sm"
            className="text-theme-primary"
          >
            <Svg
              name={theme === "dark" ? "sun" : "moon"}
              className="h-5 w-5"
              color="currentColor"
            />
          </Button>
          <Button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            tone="neutral"
            variant="soft"
            rounded="full"
            iconOnly
            size="sm"
            className="text-theme-primary"
          >
            <Svg name="menu" className="h-5 w-5" color="currentColor" />
          </Button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-theme-border bg-theme-surface lg:hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-5 sm:px-10">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                    isActiveLink(link.href)
                      ? "bg-theme-glass text-theme-primary"
                      : "text-theme-text-muted hover:bg-theme-glass hover:text-theme-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Button asChild tone="secondary" variant="solid" rounded="full" className="w-full">
              <Link href={CART_LINK}>
                <Svg name="cart" className="h-5 w-5" color="currentColor" />
                Cart
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
