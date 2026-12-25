import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "lg";
  href?: string;
};

export function Button({
  variant = "primary",
  size = "default",
  className,
  href,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-sans font-medium tracking-wide uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

  const variants = {
    primary:
      "bg-green-deep text-cream hover:bg-green-dark active:bg-green-muted",
    secondary:
      "bg-gold text-charcoal hover:bg-sand active:bg-cream",
    outline:
      "border border-green-deep text-green-deep hover:bg-green-deep hover:text-cream",
  };

  const sizes = {
    default: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
