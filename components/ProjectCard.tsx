import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/works/${project.slug}`} className="group block">
      <div className="relative aspect-[8/5] overflow-hidden rounded-sm bg-lavender">
        <Image
          src={project.coverImage}
          alt={`${project.title} cover`}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-5 border-t border-line pt-4">
        <div>
          <h3 className="text-2xl tracking-tightish">{project.title}</h3>
        </div>
      </div>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
        {project.category}
      </p>
    </Link>
  );
}
