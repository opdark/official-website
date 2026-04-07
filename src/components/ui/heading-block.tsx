import React from "react";

export interface HeadingBlockProps {
  title: string;
  subtitle?: string;
  level?: 1 | 2 | 3 | 4;
  align?: "center" | "left";
  className?: string;
  subtitleMaxWidth?: "sm" | "md" | "lg" | "none";
}

export function HeadingBlock({
  title,
  subtitle,
  level = 2,
  align = "center",
  className = "",
  subtitleMaxWidth = "md",
}: HeadingBlockProps) {
  const alignClasses = align === "center" ? "text-center" : "text-left";
  const marginClasses = "mb-8 lg:mb-12";
  const wrapperClasses = `${alignClasses} ${marginClasses} ${className}`;

  const headingTagMap: Record<number, "h1" | "h2" | "h3" | "h4"> = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
  };

  let headingTag = headingTagMap[level];
  if (!headingTag) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        `HeadingBlock: level must be 1-4, got ${level}. Using h2 as fallback.`
      );
    }
    headingTag = "h2";
  }

  const headingStyleMap: Record<number, string> = {
    1: "text-h1 font-heading font-bold",
    2: "text-h2 font-heading font-semibold",
    3: "text-h3 font-heading font-semibold",
    4: "text-h4 font-body font-semibold",
  };

  const headingClasses = headingStyleMap[level] || "text-h2 font-heading font-semibold";

  const subtitleMaxWidthMap: Record<string, string> = {
    sm: "max-w-sm",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    none: "",
  };

  const subtitleClasses = `mt-4 text-body font-body text-warm-grey ${
    align === "center"
      ? `${subtitleMaxWidthMap[subtitleMaxWidth]} mx-auto`
      : ""
  }`;

  // Type-safe heading element map without cast
  const headingElements = {
    h1: <h1 className={`text-near-black ${headingClasses}`}>{title}</h1>,
    h2: <h2 className={`text-near-black ${headingClasses}`}>{title}</h2>,
    h3: <h3 className={`text-near-black ${headingClasses}`}>{title}</h3>,
    h4: <h4 className={`text-near-black ${headingClasses}`}>{title}</h4>,
  };

  return (
    <div className={wrapperClasses}>
      {headingElements[headingTag]}
      {subtitle && <p className={subtitleClasses}>{subtitle}</p>}
    </div>
  );
}
