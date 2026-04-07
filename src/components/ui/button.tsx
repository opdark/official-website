import { Link } from "@/i18n/navigation";

// Type union: either href OR onClick, not both
type ButtonAsLink = {
  href: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  ariaLabel?: string;
  loadingLabel?: string; // Passed by parent (must be translated by parent)
}

export type ButtonPropsLink = ButtonProps & ButtonAsLink;
export type ButtonPropsButton = ButtonProps & ButtonAsButton;
export type ButtonPropsComplete = ButtonPropsLink | ButtonPropsButton;

export function Button({
  children,
  variant = "primary",
  href,
  disabled = false,
  loading = false,
  type = "button",
  onClick,
  className = "",
  ariaLabel,
  loadingLabel,
}: ButtonPropsComplete) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-body font-semibold min-h-[44px] min-w-[44px] px-5 py-2.5 text-body";

  const variantClasses = {
    primary:
      "bg-opdark-blue text-white hover:bg-opdark-blue/90 active:scale-[0.98]",
    secondary:
      "border-2 border-opdark-blue text-opdark-blue hover:bg-opdark-blue/10 active:scale-[0.98]",
    ghost: "text-opdark-blue hover:underline",
    whatsapp:
      "bg-whatsapp-green text-white hover:bg-whatsapp-green/90 active:scale-[0.98]",
  };

  const disabledClasses = disabled ? "opacity-50 pointer-events-none" : "";
  const classes = `${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`;

  const loadingSpinner = (
    <svg
      className="animate-spin mr-2 h-4 w-4 inline"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  if (href) {
    const linkContent = (
      <Link
        href={href}
        className={classes}
        aria-disabled={disabled}
        aria-busy={loading}
        aria-label={loading && loadingLabel ? loadingLabel : ariaLabel}
      >
        {loading && loadingSpinner}
        {!loading && children}
      </Link>
    );

    // Prevent keyboard navigation and focus when disabled
    if (disabled) {
      return (
        <span className="inline-block cursor-not-allowed" tabIndex={-1}>
          {linkContent}
        </span>
      );
    }

    return linkContent;
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
      aria-label={loading && loadingLabel ? loadingLabel : ariaLabel}
    >
      {loading && loadingSpinner}
      {!loading && children}
    </button>
  );
}
