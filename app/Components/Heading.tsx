import Badge from "@/app/Components/Badge";

type HeadingAlign = "left" | "center";

type HeadingProps = {
  subtitle?: React.ReactNode;
  title: React.ReactNode;
  accentTitle?: React.ReactNode;
  align?: HeadingAlign;
  className?: string;
};

const alignClasses: Record<HeadingAlign, string> = {
  left: "text-left",
  center: "text-center mx-auto",
};

const Heading = ({
  subtitle,
  title,
  accentTitle,
  align = "left",
  className = "",
}: HeadingProps) => {
  return (
    <div className={`w-full space-y-3 ${alignClasses[align]} ${className}`}>
      {subtitle && (
        <Badge
          variant="soft"
          tone="primary"
          showDot
          className="inline-flex w-fit px-4 py-1.5 rounded-full"
        >
          {subtitle}
        </Badge>
      )}

      <h2 className="text-3xl font-semibold tracking-tight text-theme-primary sm:text-4xl">
        {title}{" "}
        {accentTitle && (
          <span className="text-theme-secondary">{accentTitle}</span>
        )}
      </h2>
    </div>
  );
}

export default Heading;