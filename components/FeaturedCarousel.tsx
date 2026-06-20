"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";

type FeaturedCarouselProps = {
  projects: Project[];
};

export function FeaturedCarousel({ projects }: FeaturedCarouselProps) {
  const [isPaused, setIsPaused] = useState(false);
  const renderProjectCard = (project: Project, index: number, isDuplicate = false) => (
    <Link
      key={`${project.slug}-${isDuplicate ? "duplicate" : "original"}-${index}`}
      href={`/works/${project.slug}`}
      className="group relative block aspect-[9/16] w-[78vw] shrink-0 overflow-hidden rounded-[36px] bg-lavender sm:w-[420px] lg:w-[291px]"
      aria-hidden={isDuplicate}
      tabIndex={isDuplicate ? -1 : 0}
    >
      <Image
        src={project.coverImage}
        alt={`${project.title} cover`}
        fill
        unoptimized
        sizes="(max-width: 640px) 78vw, 291px"
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent transition duration-300 group-hover:bg-lavender/50" />
      <div className="absolute bottom-5 left-5 right-5 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:bottom-7 sm:left-7">
        <h3 className="text-3xl leading-none tracking-[0.01em] sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-current opacity-85">
          {project.category}
        </p>
      </div>
    </Link>
  );

  return (
    <div
      className="-mx-6 overflow-x-auto px-6 pb-4 sm:-mx-[52px] sm:px-[52px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={() => setIsPaused(true)}
      onPointerUp={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className={`featured-carousel-track flex w-max ${isPaused ? "is-paused" : ""}`}>
        <div className="flex shrink-0 gap-5 pr-5">
          {projects.map((project, index) => renderProjectCard(project, index))}
        </div>
        <div className="flex shrink-0 gap-5 pr-5">
          {projects.map((project, index) => renderProjectCard(project, index, true))}
        </div>
      </div>
    </div>
  );
}
