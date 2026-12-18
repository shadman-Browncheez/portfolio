"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { profile, socials } from "@/content/profile";
import { Container } from "./section";
import { DhakaClock } from "./dhaka-clock";
import { SocialGlyph } from "./icons";

const EASE = [0.22, 1, 0.36, 1] as const;

function AnimatedWord({ word, delay, reduce }: { word: string; delay: number; reduce: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
      {word.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block"
          initial={reduce ? false : { y: "108%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.045 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const reduce = Boolean(useReducedMotion());

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.75 + i * 0.1 },
    }),
  };

  return (
    <section id="top" aria-label="Introduction" className="grain relative isolate overflow-hidden">
      {/* Two soft lights: marigold behind the portrait, tide low on the left. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 top-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
        <div className="absolute -left-56 bottom-[-18rem] size-[46rem] rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]" />
      </div>

      <Container className="flex min-h-[100svh] flex-col justify-center pb-14 pt-24 md:pb-16 md:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={-6}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-raised/60 py-1.5 pl-3 pr-4 text-[15px] text-muted backdrop-blur"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-tide opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-tide" />
              </span>
              Web developer at {profile.company}
            </motion.p>

            <h1
              aria-label={profile.name}
              className="type-display text-[clamp(4.25rem,min(22vw,19svh),12rem)] font-semibold text-fg"
            >
              <AnimatedWord word={profile.firstName} delay={0.1} reduce={reduce} />
              <AnimatedWord word={profile.lastName} delay={0.28} reduce={reduce} />
            </h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="type-heading mt-6 text-[1.6rem] font-medium text-fg md:text-[2rem]"
            >
              {profile.role}, building for the web from Dhaka.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-5 max-w-[56ch] text-muted"
            >
              {profile.intro}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="rounded-full bg-signal px-6 py-3 font-medium text-on-signal shadow-[0_10px_30px_-12px_var(--signal)] transition-transform duration-200 ease-out-soft hover:-translate-y-0.5"
              >
                Explore my work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-line-strong px-6 py-3 font-medium text-fg transition-colors hover:bg-raised"
              >
                Contact me
              </a>
              <ul className="flex items-center gap-1 pl-1" aria-label="Profiles">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg"
                    >
                      <SocialGlyph label={s.label} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="hidden sm:block">
            <Portrait reduce={reduce} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Portrait({ reduce }: { reduce: boolean }) {
  return (
    <figure className="relative w-56 md:w-64">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: reduce ? 0 : 0.35 }}
        className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-raised shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]"
      >
        {profile.portrait ? (
          <Image
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 768px) 288px, 240px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0" role="img" aria-label="Portrait placeholder">
            <div className="absolute inset-0 bg-[linear-gradient(160deg,var(--raised),var(--sunken))]" />
            <div className="absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(60%_60%_at_70%_20%,var(--glow),transparent)]" />
            <span
              aria-hidden="true"
              className="type-display absolute -bottom-6 left-1/2 -translate-x-1/2 select-none text-[13rem] font-bold text-transparent [-webkit-text-stroke:1.5px_var(--signal)] md:text-[15rem]"
            >
              {profile.initials}
            </span>
          </div>
        )}
      </motion.div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 text-[15px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.location.split(",")[0]}
        </span>
        <span>
          <span className="sr-only">Local time: </span>
          <DhakaClock />
        </span>
      </figcaption>
    </figure>
  );
}
