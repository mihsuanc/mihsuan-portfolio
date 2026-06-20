import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { LightboxImage } from "@/components/LightboxImage";
import { PageTransition } from "@/components/PageTransition";
import { SectionLabel } from "@/components/SectionLabel";
import { getProjectBySlug, projects, shouldShowChallengeAndSolution } from "@/data/projects";

type WorkDetailPageProps = {
  params: {
    slug: string;
  };
};

function shouldUseTwoColumnMobileRow(row: { src: string }[]) {
  return row.some((image) => image.src.includes("camp07_"));
}

function isProductPageImage(src: string) {
  return src.includes("/projects/product%20pages/");
}

function shouldUsePerformanceCreativeGrid(row: { src: string }[]) {
  return row.some((image) => image.src.includes("/projects/performance%20creative/"));
}

function isSocialContentImage(src: string) {
  return src.includes("/projects/social%20content/");
}

function shouldUseSocialThreeColumnGrid(row: { src: string }[]) {
  return (
    row.length === 6 &&
    row.some((image) => image.src.includes("/projects/social%20content/"))
  );
}

function shouldUseSocialFourColumnGrid(row: { src: string }[]) {
  return (
    row.length === 4 &&
    row.some((image) => image.src.includes("/projects/social%20content/So07"))
  );
}

function shouldUseSocialMotionThreeColumnGrid(row: { src: string }[]) {
  return (
    row.length === 3 &&
    row.every((image) => image.src.includes("/projects/social%20content/so1"))
  );
}

function shouldUseSocialMotionStackedGrid(row: { src: string }[]) {
  return row.some((image) => image.src.includes("/projects/social%20content/so20"));
}

function shouldUseEducationalThreeColumnGrid(row: { src: string }[]) {
  return row.some((image) => image.src.includes("/projects/educational%20content/edu01"));
}

function shouldUsePropolisThreeColumnGrid(row: { src: string }[]) {
  return row.some((image) => image.src.includes("/projects/Propolis%20Gift%20Box/prop02"));
}

function isGaplessAppImage(src: string) {
  return (
    src.includes("/projects/PointsCheck%20APP/") ||
    src.includes("/projects/Beautiness%20Gym%20APP/")
  );
}

function shouldUseGaplessRows(rows: { src: string }[][]) {
  return rows.some((row) => row.some((image) => isGaplessAppImage(image.src)));
}

function getFigmaEmbedUrl(url: string) {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export function generateMetadata({ params }: WorkDetailPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project not found"
    };
  }

  return {
    title: `${project.title} | Mi Hsuan's Portfolio`,
    description: project.excerpt
  };
}

export default function WorkDetailPage({ params }: WorkDetailPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const showChallengeAndSolution = shouldShowChallengeAndSolution(project.category);

  return (
    <PageTransition className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionLabel>{project.category}</SectionLabel>
      <div className="mb-12">
        <h1 className="text-balance text-6xl leading-[0.95] tracking-tightish sm:text-8xl">
          {project.title}
        </h1>
      </div>

      <LightboxImage
          src={project.coverImage}
          alt={`${project.title} cover image`}
          fill
          priority
          sizes="100vw"
          containerClassName="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-lavender"
          className="object-cover"
        />

      <section className="mt-16">
        <div className="max-w-4xl space-y-10">
          <div>
            <h2 className="mb-4 text-2xl tracking-tightish">Project Overview</h2>
            <p className="whitespace-pre-line text-base leading-6 text-ink/72">{project.overview}</p>
          </div>
          {showChallengeAndSolution && project.challenge && (
            <div>
              <h2 className="mb-4 text-2xl tracking-tightish">Challenge</h2>
              <p className="whitespace-pre-line text-base leading-6 text-ink/72">
                {project.challenge}
              </p>
            </div>
          )}
          {showChallengeAndSolution && project.solution && (
            <div>
              <h2 className="mb-4 text-2xl tracking-tightish">Solution</h2>
              <p className="whitespace-pre-line text-base leading-6 text-ink/72">
                {project.solution}
              </p>
            </div>
          )}
        </div>
      </section>

      {project.gallerySections ? (
        <section className="mt-16 space-y-14">
          {project.gallerySections.map((section) => (
            <div key={section.title} className="border-t border-line pt-6">
              <h3 className="mb-6 text-xl font-semibold tracking-[0.01em] text-ink">
                {section.title}
              </h3>
              {section.description && (
                <p className="mb-6 max-w-4xl text-base leading-6 text-ink/72">
                  {section.description}
                </p>
              )}
              <div className={shouldUseGaplessRows(section.rows) ? "space-y-0" : "space-y-5"}>
                {section.rows.map((row, rowIndex) => (
                  <div
                    key={`${section.title}-${rowIndex}`}
                    className={
                      shouldUsePerformanceCreativeGrid(row)
                        ? "grid grid-cols-2 gap-5 md:grid-cols-3"
                        : shouldUseSocialThreeColumnGrid(row)
                        ? "grid grid-cols-2 gap-5 md:grid-cols-3"
                        : shouldUseSocialFourColumnGrid(row)
                        ? "grid grid-cols-2 gap-5 md:grid-cols-4"
                        : shouldUseSocialMotionThreeColumnGrid(row)
                        ? "grid grid-cols-3 gap-5"
                        : shouldUseSocialMotionStackedGrid(row)
                        ? "grid grid-cols-2 gap-5 md:grid-cols-3 md:items-start"
                        : shouldUseEducationalThreeColumnGrid(row)
                        ? "grid grid-cols-3 gap-5"
                        : shouldUsePropolisThreeColumnGrid(row)
                        ? "grid gap-5 md:grid-cols-3"
                        : row.some((image) => isGaplessAppImage(image.src))
                        ? "flex flex-col gap-0"
                        : shouldUseTwoColumnMobileRow(row)
                        ? "grid grid-cols-2 gap-5 md:flex md:flex-row"
                        : "flex flex-col gap-5 md:flex-row"
                    }
                  >
                    {row.some((image) => isGaplessAppImage(image.src)) ? (
                      row.map((image) => (
                        <LightboxImage
                          key={image.src}
                          src={image.src}
                          alt={`${section.title} campaign image`}
                          width={image.width}
                          height={image.height}
                          sizes="100vw"
                          containerClassName="overflow-hidden bg-lavender"
                          className="block h-auto w-full"
                        />
                      ))
                    ) : shouldUseSocialMotionStackedGrid(row) ? (
                      <>
                        <div className="contents md:flex md:flex-col md:gap-5">
                          {row.slice(0, 2).map((image) => (
                            <LightboxImage
                              key={image.src}
                              src={image.src}
                              alt={`${section.title} campaign image`}
                              width={image.width}
                              height={image.height}
                              sizes="(min-width: 768px) 33vw, 50vw"
                              containerClassName="overflow-hidden rounded-sm bg-lavender"
                              className="block h-auto w-full"
                            />
                          ))}
                        </div>
                        {row.slice(2).map((image) => (
                          <LightboxImage
                            key={image.src}
                            src={image.src}
                            alt={`${section.title} campaign image`}
                            width={image.width}
                            height={image.height}
                            sizes="(min-width: 768px) 33vw, 50vw"
                            containerClassName="overflow-hidden rounded-sm bg-lavender"
                            className="block h-auto w-full"
                          />
                        ))}
                      </>
                    ) : (
                    row.map((image) => (
                      <LightboxImage
                        key={image.src}
                        src={image.src}
                        alt={`${section.title} campaign image`}
                        width={image.width}
                        height={image.height}
                        sizes={
                          row.length === 1
                            ? "100vw"
                            : row.length === 2
                              ? "50vw"
                              : shouldUseSocialFourColumnGrid(row)
                                ? "(min-width: 768px) 25vw, 50vw"
                              : shouldUseEducationalThreeColumnGrid(row)
                                ? "33vw"
                              : shouldUsePropolisThreeColumnGrid(row)
                                ? "(min-width: 768px) 33vw, 100vw"
                              : shouldUseSocialMotionThreeColumnGrid(row)
                                ? "33vw"
                              : shouldUseSocialMotionStackedGrid(row)
                                ? "50vw"
                              : shouldUsePerformanceCreativeGrid(row)
                                ? "(min-width: 768px) 33vw, 50vw"
                              : shouldUseSocialThreeColumnGrid(row)
                                ? "(min-width: 768px) 33vw, 50vw"
                              : row.length === 3
                                ? "33vw"
                                : shouldUseTwoColumnMobileRow(row)
                                  ? "(min-width: 768px) 25vw, 50vw"
                                  : "25vw"
                        }
                        containerClassName={`overflow-hidden rounded-sm bg-lavender md:[flex:var(--media-flex)] ${
                          isProductPageImage(image.src) ? "mx-auto w-full md:max-w-4xl" : ""
                        }`}
                        style={
                          {
                            "--media-flex": `${
                              isSocialContentImage(image.src) ? 1 : image.width / image.height
                            } 1 0`
                          } as CSSProperties
                        }
                        className="block h-auto w-full"
                      />
                    ))
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      ) : (
        <section className="mt-16 grid gap-6 md:grid-cols-2">
          {project.images.map((image) => (
            <LightboxImage
                key={image}
                src={image}
                alt={`${project.title} project image`}
                fill
                sizes="50vw"
                containerClassName="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-lavender"
                className="object-cover"
              />
          ))}
        </section>
      )}

      {project.figmaPrototype && (
        <section className="mt-16 border-t border-line pt-6">
          <h2 className="mb-6 text-xl font-semibold tracking-[0.01em] text-ink">
            {project.figmaPrototype.title}
          </h2>
          <div className="relative aspect-[9/16] overflow-hidden rounded-sm bg-lavender md:aspect-[16/10]">
            <iframe
              title={project.figmaPrototype.title}
              src={getFigmaEmbedUrl(project.figmaPrototype.url)}
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </section>
      )}

      <div className="mt-16 flex justify-center border-t border-line pt-8">
        <Link
          href="/works"
          className="rounded-full border border-ink px-6 py-3 text-sm uppercase tracking-[0.18em] text-ink transition hover:bg-ink hover:text-paper"
        >
          Back to works
        </Link>
      </div>
    </PageTransition>
  );
}
