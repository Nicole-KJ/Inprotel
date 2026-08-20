import Image from "next/image";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { values } from "@/lib/data";

export function About() {
  return (
    <section id="acerca" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="01" label="Acerca de Inprotel" />
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Experiencia técnica al servicio de operaciones{" "}
                <span className="text-gradient">que no pueden fallar</span>.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted">
                Trabajamos con equipos capacitados y con trayectoria sobresaliente en el
                sector de infraestructura y telecomunicaciones. Cada proyecto se ejecuta con
                un mismo estándar: calidad superior y una experiencia de cliente que marca la
                diferencia.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Desde el diagnóstico inicial hasta la puesta en marcha y el soporte continuo,
                implementamos recursos de forma eficiente y capacitamos constantemente a
                nuestro equipo para sostener la continuidad operativa de nuestros clientes.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glow-border relative mt-8 aspect-[514/700] max-h-[440px] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/inprotel-team.png"
                  alt="Equipo técnico de Inprotel revisando un proyecto en campo"
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {values.map((value, i) => (
                <Reveal key={value.title} delay={0.08 * i}>
                  <div className="glow-border h-full rounded-2xl border border-border bg-background-elevated p-6 transition-colors hover:border-cyan/40">
                    <value.icon className="h-6 w-6 text-teal" strokeWidth={1.75} />
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
