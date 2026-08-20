import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { siteConfig } from "@/lib/data";

export function Contact() {
  return (
    <section id="contacto" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="04" label="Contacto" />
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Hablemos de tu próximo proyecto{" "}
                <span className="text-gradient">crítico</span>.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                Cuéntanos qué necesitas y un especialista de Inprotel se pondrá en contacto
                contigo a la brevedad.
              </p>

              <div className="mt-10 space-y-6">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/60 text-teal">
                    <Mail className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Correo
                    </p>
                    <p className="mt-1 font-display text-base text-foreground transition-colors group-hover:text-cyan">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a href={siteConfig.phoneHref} className="group flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/60 text-teal">
                    <Phone className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Teléfono
                    </p>
                    <p className="mt-1 font-display text-base text-foreground transition-colors group-hover:text-cyan">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/60 text-teal">
                    <MapPin className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Ubicación
                    </p>
                    <p className="mt-1 font-display text-base text-foreground">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glow-border relative mt-8 aspect-[510/700] max-h-[380px] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/inprotel-trust.png"
                  alt="Compromiso de Inprotel con la calidad, el soporte y la relación con sus clientes"
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form className="glow-border relative rounded-2xl border border-border bg-background-elevated p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Nombre
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyan"
                      placeholder="Tu nombre"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Empresa
                    </span>
                    <input
                      type="text"
                      name="company"
                      className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyan"
                      placeholder="Nombre de tu empresa"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Correo
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyan"
                      placeholder="tu@empresa.com"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Teléfono
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyan"
                      placeholder="+505"
                    />
                  </label>
                </div>

                <label className="mt-6 flex flex-col gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    Mensaje
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyan"
                    placeholder="Cuéntanos sobre tu proyecto..."
                  />
                </label>

                <button
                  type="submit"
                  className="mt-7 w-full rounded-full bg-gradient-to-r from-cyan to-teal px-7 py-3.5 font-display text-sm font-semibold text-ink transition-transform hover:scale-[1.01] sm:w-auto"
                >
                  Enviar mensaje
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
