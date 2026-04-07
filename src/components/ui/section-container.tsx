export interface SectionContainerProps
  extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  background?: "default" | "tinted" | "navy";
  className?: string;
  id?: string;
  as?: "section" | "div" | "article" | "aside";
}

export function SectionContainer({
  children,
  background = "default",
  className = "",
  id,
  as: Component = "section",
  ...rest
}: SectionContainerProps) {
  const backgroundClasses = {
    default: "bg-frost-white text-near-black",
    tinted: "bg-section-tint text-near-black",
    navy: "bg-opdark-navy text-white",
  };

  const sectionClasses = `${backgroundClasses[background]} ${className}`;

  return (
    <Component id={id} className={sectionClasses} {...rest}>
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-16 py-8 md:py-12 lg:py-24">
        {children}
      </div>
    </Component>
  );
}
