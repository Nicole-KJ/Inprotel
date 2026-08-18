import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { productCategories } from "@/lib/data";

export function Products() {
  return (
    <section id="productos" className="relative border-t border-border py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionLabel index="03" label="Productos" />
          <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Equipamiento especializado para cada capa de tu infraestructura.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((category, i) => (
            <Reveal key={category.title} delay={0.06 * i} className="h-full">
              <div className="h-full bg-background-elevated p-7 transition-colors hover:bg-navy/40">
                <span className="font-mono text-xs text-teal">0{i + 1}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
