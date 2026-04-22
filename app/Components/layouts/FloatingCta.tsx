import Link from "next/link";
import Image from "next/image";
import Badge from "@/app/Components/Badge";
import Button from "@/app/Components/Button";

type FloatingCtaProps = {
  badge?: string;
  subtitle?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
};

const floatingCycles = Array.from({ length: 100 }, (_, index) => ({
  id: index,
  size: 28 + (index % 7) * 8,
  left: (index * 9.7) % 100,
  top: (index * 13.5) % 100,
  delay: (index % 14) * 0.45,
  duration: 9 + (index % 8) * 1.2,
  opacity: 0.12 + (index % 5) * 0.05,
  rotate: (index * 19) % 360,
  driftX1: -22 + (index % 9) * 6,
  driftY1: -14 - (index % 7) * 5,
  driftX2: 18 - (index % 8) * 4,
  driftY2: -32 - (index % 6) * 6,
  driftX3: -12 + (index % 10) * 3,
  driftY3: -10 - (index % 5) * 4,
  scaleMid: 1 + (index % 4) * 0.08,
  scaleEnd: 0.9 + (index % 3) * 0.05,
}));

function CycleParticle() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <circle cx="16" cy="46" r="10" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="48" cy="46" r="10" stroke="currentColor" strokeWidth="2.8" />
      <path
        d="M16 46L28 26H36L30 46H16Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 26L44 46"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M28 26L24 20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M34 20H42"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M30 46H35"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M42 22L48 18"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FloatingCta({
  badge = "Cycle Craft",
  title = "Build your next ride with confidence and style.",
  description = "Talk to our team about complete bikes, premium components, and custom cycle builds designed for comfort, speed, and long-term durability.",
  buttonLabel = "Explore Collection",
  href = "/shop",
  imageSrc = "/herosectiontwo.png",
  imageAlt = "Featured New Humber cycle",
}: FloatingCtaProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-4xl border border-theme-border bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.20),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(234,88,12,0.14),transparent_28%),linear-gradient(135deg,#071120_0%,#0f172a_38%,#12213d_100%)] px-6 py-4 text-white shadow-[0_32px_90px_rgba(2,8,23,0.45)] ">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingCycles.map((cycle) => (
          <span
            key={cycle.id}
            className="cta-cycle-particle absolute block text-white/30 drop-shadow-[0_0_10px_rgba(96,165,250,0.14)]"
            style={{
              width: `${cycle.size}px`,
              height: `${cycle.size}px`,
              left: `${cycle.left}%`,
              top: `${cycle.top}%`,
              opacity: cycle.opacity,
              animationDelay: `${cycle.delay}s`,
              animationDuration: `${cycle.duration}s`,
              ["--cycle-rotate-start" as string]: `${cycle.rotate}deg`,
              ["--cycle-rotate-mid" as string]: `${cycle.rotate + 38}deg`,
              ["--cycle-rotate-end" as string]: `${cycle.rotate + 104}deg`,
              ["--cycle-drift-x1" as string]: `${cycle.driftX1}px`,
              ["--cycle-drift-y1" as string]: `${cycle.driftY1}px`,
              ["--cycle-drift-x2" as string]: `${cycle.driftX2}px`,
              ["--cycle-drift-y2" as string]: `${cycle.driftY2}px`,
              ["--cycle-drift-x3" as string]: `${cycle.driftX3}px`,
              ["--cycle-drift-y3" as string]: `${cycle.driftY3}px`,
              ["--cycle-scale-mid" as string]: `${cycle.scaleMid}`,
              ["--cycle-scale-end" as string]: `${cycle.scaleEnd}`,
            }}
          >
            <CycleParticle />
          </span>
        ))}
      </div>

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
        <div className="max-w-2xl space-y-6">
        <Badge
          variant="soft"
          tone="primary"
          showDot
          className="inline-flex rounded-full border border-white/12 bg-white/8 px-4 py-1.5 text-[11px] text-white shadow-none backdrop-blur-md"
        >
          {badge}
        </Badge>

        <div className="space-y-3">
         
          <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {title}
          </h2>
          <p className="max-w-xl text-base leading-8 text-slate-200/88 sm:text-lg">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button asChild tone="secondary" variant="solid" rounded="full" size="lg">
            <Link href={href}>{buttonLabel}</Link>
          </Button>

        
        </div>
      </div>

        <div className="relative">
      
          <div className="relative flex min-h-70 items-center justify-center sm:min-h-85">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={520}
              height={420}
              className="w-auto object-contain "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
