import Image from "next/image";

type LogoProps = {
  className?: string;
  /** "mark" = icon + wordmark. "full" = icon + wordmark + tagline. */
  variant?: "mark" | "full";
  priority?: boolean;
};

export function Logo({ className = "", variant = "mark", priority = false }: LogoProps) {
  if (variant === "full") {
    return (
      <Image
        src="/inprotel-logo-text.png"
        alt="Inprotel — Infraestructura, Proyectos, Telecomunicaciones"
        width={1104}
        height={221}
        priority={priority}
        className={`w-auto ${className}`}
      />
    );
  }

  return (
    <Image
      src="/inprotel-logo.png"
      alt="Inprotel"
      width={635}
      height={234}
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}
