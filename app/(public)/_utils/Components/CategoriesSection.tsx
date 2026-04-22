"use client";

import { useState } from "react";
import Image from "next/image";
import Heading from "@/app/Components/Heading";
import Button from "@/app/Components/Button";

type Category = {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  href: string;
  badge: string;
};

const categories: Category[] = [
  {
    id: 1,
    title: "Performance Bikes",
    shortTitle: "Bikes",
    description: "Mountain, road, and hybrid cycles for all rides.",
    image: "/categories/performance-bike.png",
    href: "/shop/performance-bikes",
    badge: "Top Collection",
  },
  {
    id: 2,
    title: "Rider Essentials",
    shortTitle: "Essentials",
    description: "Helmets, gloves, pumps, and riding gear.",
    image: "/categories/rider-essentials.png",
    href: "/shop/rider-essentials",
    badge: "Safety First",
  },
  {
    id: 3,
    title: "Parts & Upgrades",
    shortTitle: "Parts",
    description: "Chains, tires, pedals, and upgrades.",
    image: "/categories/parts-upgrades.png",
    href: "/shop/parts-upgrades",
    badge: "Workshop Picks",
  },
  {
    id: 4,
    title: "Electric Cycles",
    shortTitle: "E-Bikes",
    description: "Modern electric cycles for daily travel.",
    image: "/categories/electric-cycle.png",
    href: "/shop/electric-cycles",
    badge: "Modern Mobility",
  },
];

export default function CategoriesSection() {
  const [selected, setSelected] = useState(categories[0]);

  return (
    <section>
      <div className="flex flex-col gap-10">
        <Heading
          subtitle="Shop by Category"
          align="center"
          title="Find the right collection "
          accentTitle="for every rider."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-theme-border bg-theme-surface p-6 lg:col-span-2">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase text-theme-secondary">
                {selected.badge}
              </span>

              <h3 className="text-2xl font-semibold text-theme-primary">
                {selected.title}
              </h3>

              <p className="text-sm leading-7 text-theme-text-muted">
                {selected.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <Button tone="secondary" variant="solid" rounded="full">
                Explore
              </Button>

              <Image
                src={selected.image}
                alt={selected.title}
                width={140}
                height={120}
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {categories.map((cat) => {
              const active = selected.id === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-theme-primary bg-theme-surface-muted"
                      : "border-theme-border bg-theme-surface hover:border-theme-primary/50"
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    width={60}
                    height={60}
                    className="object-contain"
                  />

                  <div className="min-w-0">
                    <p className="font-semibold text-theme-primary">
                      {cat.shortTitle}
                    </p>
                    <p className="text-sm text-theme-text-muted">
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}