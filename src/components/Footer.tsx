import { FacebookIcon, InstagramIcon, LinkedinIcon } from "./icons/SocialIcons";
import { Logo } from "./Logo";
import { navLinks, siteConfig } from "@/lib/data";

// TODO: point these at Inprotel's real social profiles once confirmed.
const socials = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background-elevated">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="full" className="h-12" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.tagline}. Infraestructura crítica y telecomunicaciones con
              estándares de calidad superior.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-cyan hover:text-cyan"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Navegación
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground transition-colors hover:text-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Contacto
            </p>
            <ul className="mt-5 space-y-3 text-sm text-foreground">
              <li>{siteConfig.address}</li>
              <li>
                <a href={siteConfig.phoneHref} className="transition-colors hover:text-cyan">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-cyan"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Inprotel. Todos los derechos reservados.</p>
          <p className="font-mono uppercase tracking-[0.2em]">
            Liderazgo en Proyectos de Misión Crítica
          </p>
        </div>
      </div>
    </footer>
  );
}
