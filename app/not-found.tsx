import type { Metadata } from "next";
import NotFoundActions from "@/app/Components/NotFoundActions";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16 sm:px-10">
      <section className="w-full max-w-3xl rounded-[2rem] border border-theme-border bg-theme-surface px-8 py-12 text-center shadow-[0_24px_70px_rgba(var(--theme-shadow)/0.12)]">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-theme-secondary">
          404 Error
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-theme-primary sm:text-5xl">
          Page not found
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-theme-text-muted sm:text-lg">
          The page you requested could not be found. It may have been moved,
          deleted, or the link might be incorrect.
        </p>

        <div className="mt-8">
          <NotFoundActions />
        </div>
      </section>
    </main>
  );
}
