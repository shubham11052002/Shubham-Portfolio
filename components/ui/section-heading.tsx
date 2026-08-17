type SectionHeadingProps = {
  code: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  code,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`entry-code flex items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="text-brass">{code}</span>
        <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
      </div>
      <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 max-w-2xl text-muted ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
