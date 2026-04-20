export default function PageChildren() {
  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden border-b border-stone-200 bg-[radial-gradient(circle_at_top,_rgba(120,113,108,0.15),_transparent_45%),linear-gradient(180deg,_#f5f5f4_0%,_#fafaf9_55%,_#ffffff_100%)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-stone-500">
              Heritage Cycling
            </p>
            <h1 className="max-w-3xl font-sans text-5xl font-semibold tracking-tight text-stone-950 sm:text-6xl">
              New Humber House Cycle
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-700 sm:text-xl">
              A refined home for timeless bicycles, enduring craftsmanship, and
              the road culture that keeps classic cycling alive.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-[0_20px_60px_rgba(28,25,23,0.08)] backdrop-blur">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-stone-500">
              Brand Focus
            </p>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-stone-950">
              Built around history, detail, and a premium cycling identity.
            </p>
            <p className="mt-4 text-base leading-7 text-stone-600">
              This base homepage can now support route-by-route SEO while
              keeping the brand title structure consistent across the app.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-16 sm:px-10 lg:grid-cols-3 lg:px-12">
        <article className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
            Heritage
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600">
            Celebrate the Humber legacy through storytelling, archival detail,
            and a visual identity shaped by classic cycling culture.
          </p>
        </article>

        <article className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
            Craft
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600">
            Present bicycles, components, and design choices with a premium
            editorial feel that supports trust and search visibility.
          </p>
        </article>

        <article className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
            Growth
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600">
            Use the global metadata template in the layout, then add
            page-specific SEO on each route with its own title and description.
          </p>
        </article>
      </section>
    </main>
  );
}
