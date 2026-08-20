"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { services } from "@/lib/data";

const marqueeItems = [...services.map((s) => s.title), ...services.map((s) => s.title)];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 md:pb-28">
      {/* full-bleed banner, pushed below the fixed header so the logos don't collide */}
      <div className="pt-20">
        <div className="relative aspect-[1983/793] max-h-[80vh] min-h-[360px] w-full">
          <Image
            src="/ImprotelMainWebImage.png"
            alt="Inprotel — Conectamos infraestructura con soluciones que impulsan el futuro"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative pt-16 md:pt-20">
        {/* backdrop */}
        <div className="pointer-events-none absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] animate-pulse-slow rounded-full bg-cyan/20 blur-[120px]" />
        <div className="pointer-events-none absolute top-40 left-[-10%] h-[420px] w-[420px] animate-pulse-slow rounded-full bg-teal/15 blur-[120px] [animation-delay:1.5s]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background-elevated px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-cyan"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
            Infraestructura Crítica &amp; Telecomunicaciones
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-4xl font-display text-5xl leading-[1.02] font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Liderazgo en proyectos de{" "}
            <span className="text-gradient">misión crítica</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted"
          >
            Inprotel se destaca por sus recursos humanos, capacitados y con experiencia
            sobresaliente en el sector de infraestructura y telecomunicaciones, donde la alta
            calidad y la experiencia de los clientes es fundamental en el desarrollo de
            proyectos y prestación de servicios.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#servicios"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-teal px-7 py-3.5 font-display text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              Ver servicios
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-display text-sm font-semibold text-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              Hablar con un especialista
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* marquee strip */}
        <div className="relative mt-20 border-y border-border bg-background-elevated/60 py-4">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
            {marqueeItems.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-10 font-mono text-sm tracking-wide text-muted"
              >
                {item}
                <span className="text-teal">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
