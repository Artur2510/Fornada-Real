import logoUrl from "../assets/logo.webp";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-14 w-auto" }: LogoProps) {
  return <img src={logoUrl} alt="Fornada Real — Premium Quality" className={`object-contain ${className}`} />;
}
