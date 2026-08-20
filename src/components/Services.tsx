import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="servicios" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionLabel index="02" label="Servicios" />
          <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Soluciones integrales para infraestructura de misión crítica.
            </h2>
            <a
              href="#contacto"
              className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan transition-colors hover:text-teal"
            >
              Solicitar cotización
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glow-border relative mt-10 aspect-[489/816] max-h-[380px] w-full max-w-xs overflow-hidden rounded-2xl border border-border sm:max-w-sm">
            <Image
              src="/inprotel-network.png"
              alt="Torre de telecomunicaciones de Inprotel sobre una ciudad al atardecer"
              fill
              sizes="(min-width: 640px) 384px, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={0.06 * i}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-background-elevated p-7 transition-colors hover:border-cyan/40">
                <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan/10 blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100" />

                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/60 text-teal">
                    <service.icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-xs text-muted/70">{service.index}</span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
