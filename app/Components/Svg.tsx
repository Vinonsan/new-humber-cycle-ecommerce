import type { SVGProps } from "react";

export const SVG_NAMES = {
  menu: "menu",
  sun: "sun",
  moon: "moon",
  cart: "cart",
} as const;

export type SvgName = keyof typeof SVG_NAMES;

type SvgProps = SVGProps<SVGSVGElement> & {
  name: SvgName;
  size?: number;
  color?: string;
};

export default function Svg({
  name,
  size = 24,
  color = "currentColor",
  ...props
}: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ color }}
      {...props}
    >
      {name === "menu" && (
        <>
          <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {name === "sun" && (
        <>
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2.5V4.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 19.3V21.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4.93 4.93L6.48 6.48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.52 17.52L19.07 19.07" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M2.5 12H4.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M19.3 12H21.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4.93 19.07L6.48 17.52" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.52 6.48L19.07 4.93" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {name === "moon" && (
        <path
          d="M20 15.2A7.8 7.8 0 1 1 8.8 4A6.5 6.5 0 0 0 20 15.2Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      )}

      {name === "cart" && (
        <>
          <path
            d="M3.5 5.5H6l1.5 8.5h8.72a2 2 0 0 0 1.96-1.61l1.1-5.89H8.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 18.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm7 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
            fill="currentColor"
          />
        </>
      )}
    </svg>
  );
}
