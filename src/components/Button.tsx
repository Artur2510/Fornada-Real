import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "whatsapp";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-gold text-brand-black hover:bg-brand-gold-light hover:shadow-lg hover:shadow-brand-gold/30 disabled:bg-brand-gold/40 disabled:text-brand-black/50 disabled:shadow-none",
  secondary:
    "bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5a]",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
