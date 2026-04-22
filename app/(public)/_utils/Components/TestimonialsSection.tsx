"use client";

import { useState, type SVGProps } from "react";
import Image from "next/image";
import Heading from "@/app/Components/Heading";

type IconProps = SVGProps<SVGSVGElement>;

type Testimonial = {
  name: string;
  location: string;
  review: string;
  rating: number;
  image: string;
  accentClass: string;
};

function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m12 2.75 2.84 5.76 6.35.92-4.6 4.49 1.09 6.33L12 17.27l-5.68 2.98 1.08-6.33-4.59-4.49 6.34-.92L12 2.75Z" />
    </svg>
  );
}

function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M10.5 11.5c0 4.2-2.5 7.2-6.5 8.5l-.8-1.6c2.2-.9 3.5-2.2 4-4.2H3.5V5.5h7v6Zm10 0c0 4.2-2.5 7.2-6.5 8.5l-.8-1.6c2.2-.9 3.5-2.2 4-4.2h-3.7V5.5h7v6Z" />
    </svg>
  );
}

function ArrowLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

const testimonials: Testimonial[] = [
  {
    name: "Nimal Perera",
    location: "Colombo",
    review:
      "Excellent service and quality cycles. The staff helped me choose the perfect bike for daily use.",
    rating: 5,
    image: "/testimonials/customer-1.jpg",
    accentClass: "bg-theme-secondary",
  },
  {
    name: "Ayesha Fernando",
    location: "Kandy",
    review:
      "Very easy to find the right accessories and spare parts. The service was professional and fast.",
    rating: 5,
    image: "/testimonials/customer-2.jpg",
    accentClass: "bg-theme-primary",
  },
  {
    name: "Rizwan Hameed",
    location: "Galle",
    review:
      "Trusted shop with genuine parts and great support. I highly recommend Humber Cycle House.",
    rating: 4,
    image: "/testimonials/customer-3.jpg",
    accentClass: "bg-theme-secondary",
  },
  {
    name: "Kasun Silva",
    location: "Negombo",
    review:
      "The ordering process was smooth and the cycle arrived in perfect condition. Great experience overall.",
    rating: 5,
    image: "/testimonials/customer-4.jpg",
    accentClass: "bg-theme-primary",
  },
  {
    name: "Fathima Riya",
    location: "Jaffna",
    review:
      "I found the right bike and accessories easily. Their team was helpful and professional throughout.",
    rating: 5,
    image: "/testimonials/customer-5.jpg",
    accentClass: "bg-theme-secondary",
  },
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const visibleTestimonials = Array.from({ length: visibleCount }, (_, index) => {
    return testimonials[(startIndex + index) % testimonials.length];
  });

  const handlePrevious = () => {
    setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section >
      <div className="mx-auto flex w-full flex-col gap-10 ">
     
          <Heading
            subtitle="Testimonials"
            align="center"
            title="What Our "
            accentTitle="Customers Say"
          />

        

        <div className="grid gap-6 lg:grid-cols-3">
          {visibleTestimonials.map(({ name, location, review, rating, image, accentClass }) => (
            <article
              key={name}
              className="relative overflow-hidden rounded-lg border border-theme-border bg-theme-surface p-8 "
            >
              <div className="absolute inset-x-10 top-0 h-px bg-theme-border" />
              <div className="absolute bottom-0 left-0 h-20 w-20 rounded-tr-full bg-theme-secondary" />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-theme-secondary bg-theme-surface-muted">
                  <Image
                    src={image}
                    alt={name}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-1 text-theme-secondary">
                  {Array.from({ length: 5 }, (_, index) => (
                    <StarIcon
                      key={`${name}-${index}`}
                      className={`h-5 w-5 ${index < rating ? "opacity-100" : "opacity-20"}`}
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-8">
                <h3 className="text-2xl font-semibold text-theme-primary">
                  {name}
                </h3>
                <p className="text-sm text-theme-text-soft">{location}</p>
              </div>

              <p className="relative z-10 mt-8 text-base leading-8 text-theme-text-muted">
                {review}
              </p>

              <div className="relative z-10 mt-8 flex justify-end text-theme-secondary">
                <QuoteIcon className="h-12 w-12" />
              </div>

              <div className={`absolute right-0 top-0 h-1.5 w-24 rounded-bl-2xl ${accentClass}`} />
            </article>
          ))}
        </div>

        
         <div className="hidden items-center w-full justify-center gap-3 md:flex">
            <button
              type="button"
              onClick={handlePrevious}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-theme-border bg-theme-surface text-theme-primary transition hover:border-theme-primary hover:bg-theme-surface-muted"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-theme-border bg-theme-surface text-theme-primary transition hover:border-theme-primary hover:bg-theme-surface-muted"
            >
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>
      </div>
    </section>
  );
}