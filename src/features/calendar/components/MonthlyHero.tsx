"use client";

import Image from "next/image";

import { monthThemes } from "@/features/calendar/constants";

export interface MonthlyHeroProps {
  monthIndex: number;
}

const monthHeroImages = [
  "/month-pic/January.webp",
  "/month-pic/february.jpg",
  "/month-pic/march.jpg",
  "/month-pic/april.jpeg",
  "/month-pic/may.jpg",
  "/month-pic/june.jpg",
  "/month-pic/july.jpg",
  "/month-pic/aug.jpg",
  "/month-pic/sept.jpg",
  "/month-pic/oct.jpg",
  "/month-pic/nov.avif",
  "/month-pic/dec.jpg",
] as const;

const monthHeroPositions = [
  "center 38%",
  "center 40%",
  "center 38%",
  "center 42%",
  "center 40%",
  "center 36%",
  "center 35%",
  "center 42%",
  "center 40%",
  "center 40%",
  "center 36%",
  "center 38%",
] as const;

export const MonthlyHero = ({ monthIndex }: Readonly<MonthlyHeroProps>) => {
  const theme = monthThemes[monthIndex] ?? monthThemes[0];
  const heroSrc = monthHeroImages[monthIndex] ?? monthHeroImages[0];
  const heroPosition = monthHeroPositions[monthIndex] ?? monthHeroPositions[0];

  return (
    <figure className="relative mt-2 overflow-hidden rounded-2xl border border-[#cbbba1] shadow-[0_12px_26px_rgba(0,0,0,0.18)] sm:mt-3">
      <div className="relative h-44 overflow-hidden sm:h-48">
        <Image
          src={heroSrc}
          alt={theme.alt}
          fill
          sizes="(max-width: 768px) 92vw, 620px"
          unoptimized
          priority={monthIndex === 0}
          className="object-cover"
          style={{ objectPosition: heroPosition }}
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${theme.tint} opacity-20`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_45%)]" />
        <div className="absolute bottom-3 left-3 rounded-full border border-white/40 bg-[#39281a]/28 px-3 py-1 text-[10px] tracking-[0.16em] text-[#f9f3e8] uppercase">
          {theme.mood}
        </div>
      </div>
    </figure>
  );
};
