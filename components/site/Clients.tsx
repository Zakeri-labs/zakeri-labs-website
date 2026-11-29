"use client";

import { Container, Eyebrow, Reveal } from "@/components/site/blocks";
import { HOME } from "@/lib/content/home";
import { clients } from "@/lib/clients";
import { useCopy } from "@/lib/i18n";

/** For very light marks: drawn darker until hovered. */
const LIGHT =
  "[@media(hover:hover)]:brightness-75 [@media(hover:hover)]:contrast-150 [@media(hover:hover)]:group-hover:brightness-100 [@media(hover:hover)]:group-hover:contrast-100";

/** Same visual weight for wide and square marks: a square logo is drawn taller than a wordmark. */
const drawHeight = (scale: number | undefined, w: number, h: number) =>
  Math.round(Math.min(64, 52 / Math.pow(w / h, 0.45)) * (scale ?? 1));

export function Clients({ id }: { id?: string }) {
  const c = useCopy(HOME).clients;
  return (
    <section id={id} className="relative scroll-mt-20 py-14 lg:py-20">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-bold leading-tight sm:text-5xl">
            {c.title}
          </h2>
        </Reveal>
        <ul aria-label={c.eyebrow} className="mt-10 flex flex-wrap justify-center gap-3">
          {clients().map((l) => {
            const img = l.img;
            const name = l.name;
            return (
              <li
                key={l.logo}
                className="group flex h-20 w-[calc(50%-6px)] flex-col items-center justify-center gap-1 rounded-xl bg-white px-4 sm:h-24 sm:w-[calc(33.333%-8px)] lg:w-[calc(16.666%-10px)]"
              >
                {/* grey until hover on devices that can hover; always in colour on phones */}
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized webp, below the fold */}
                <img
                  src={img.src}
                  alt={name}
                  title={name}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  style={{ height: drawHeight(l.scale, img.width, img.height) }}
                  className={`w-auto max-w-full object-contain transition duration-300 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0 ${l.light ? LIGHT : ""}`}
                />
                {l.caption && (
                  <span
                    aria-hidden
                    className="text-[11px] font-medium leading-none text-neutral-500"
                    dir="ltr"
                  >
                    {name}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
