"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import type { ApplicationCarouselSlide } from "@/content/home/application-carousel";

const AUTO_MS = 4000;

export function ApplicationCarousel({ slides }: { slides: ApplicationCarouselSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const goTo = useCallback((index: number) => {
    const count = slides.length;
    if (count === 0) return;
    setActive(((index % count) + count) % count);
  }, [slides.length]);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const previous = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused || hovering || focused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive(current => (current + 1) % slides.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [paused, hovering, focused, reducedMotion, active, slides.length]);

  const slide = slides[active] ?? slides[0];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="汽车应用位置"
      tabIndex={0}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          previous();
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onPointerDown={event => {
        if (event.pointerType === "touch") startX.current = event.clientX;
      }}
      onPointerUp={event => {
        if (event.pointerType !== "touch" || startX.current == null) return;
        const delta = event.clientX - startX.current;
        startX.current = null;
        if (Math.abs(delta) > 40) {
          if (delta > 0) previous();
          else next();
        }
      }}
      className="relative mx-auto w-full max-w-[440px] select-none focus-visible:outline-none"
      style={{ touchAction: "pan-y" }}
    >
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-[#F7F1E8] shadow-[0_14px_40px_rgba(30,30,32,0.08)]">
        {slides.map((item, index) => (
          <div
            key={item.id}
            aria-hidden={index !== active}
            className={`absolute inset-0 transition-opacity duration-500 ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              preload={index === 0}
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 70vw, 92vw"
              className={item.kind === "product" ? "object-contain p-10" : "object-cover"}
              draggable={false}
            />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/40" />
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-700">
            {slide.eyebrow}
          </p>
          <h3 className="mt-1 text-[18px] font-semibold leading-snug tracking-[-0.01em] text-ink" aria-live="polite">
            {slide.title}
          </h3>
          <p className="mt-1.5 max-w-[420px] text-caption leading-relaxed text-muted">{slide.description}</p>
        </div>
        <Link
          href={slide.href}
          className="mt-1 inline-flex shrink-0 items-center gap-1 text-caption font-semibold text-brand-700 underline-offset-4 hover:underline"
        >
          {slide.cta}
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={previous}
          aria-label="上一张汽车应用图"
          className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-muted transition-colors hover:border-brand-500 hover:text-brand-700"
        >
          <ArrowLeft size={14} />
        </button>
        <div className="flex items-center gap-1.5" role="group" aria-label="选择汽车应用图">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === active}
              aria-label={`第 ${index + 1} 张：${item.title}`}
              onClick={() => goTo(index)}
              className={`h-2 rounded-full transition-all ${index === active ? "w-6 bg-brand-500" : "w-2 bg-line hover:bg-brand-300"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="下一张汽车应用图"
          className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-muted transition-colors hover:border-brand-500 hover:text-brand-700"
        >
          <ArrowRight size={14} />
        </button>
        <button
          type="button"
          onClick={() => setPaused(value => !value)}
          aria-label={paused || reducedMotion ? "继续自动轮播" : "暂停自动轮播"}
          disabled={reducedMotion}
          className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-muted transition-colors hover:border-brand-500 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {paused || reducedMotion ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>
    </section>
  );
}
