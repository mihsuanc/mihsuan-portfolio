import Link from "next/link";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { PageTransition } from "@/components/PageTransition";
import { RotatingPhrase } from "@/components/RotatingPhrase";
import { ScrollCue } from "@/components/ScrollCue";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function Home() {
  const featuredProjectSlugs = [
    "campaign-visuals",
    "performance-creative",
    "educational-content",
    "ai-advertising-analyzer",
    "propolis-gift-box",
    "personalize-nutrition-website-refresh"
  ];
  const featuredProjects = featuredProjectSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 sm:px-[52px] sm:pt-24 lg:pb-28">
        <div className="max-w-6xl">
          <p className="mb-6 text-sm tracking-[0.04em] text-ink/55">
            Hi, I’m Mi Hsuan — a creative designer.
          </p>
          <h1 className="max-w-5xl text-balance text-[3.45rem] leading-[1] tracking-[0.01em] sm:text-8xl lg:text-[7.5rem]">
            <em className="block font-normal italic sm:inline">I design</em> <RotatingPhrase />
          </h1>
          <div className="mt-8 max-w-2xl sm:mt-10">
            <p className="max-w-full text-lg leading-7 text-ink/72 sm:text-xl sm:leading-8">
              With experience across e-commerce, media, and healthcare brands, I design visual
              systems and campaigns that connect branding, marketing, and performance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/works" className="rounded-full bg-ink px-6 py-3 text-paper">
                View works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lavender/70 px-6 py-16 sm:px-[52px]">
        <div className="mx-auto max-w-7xl border-t border-ink/20 pt-8 text-center">
          <p className="mx-auto max-w-[760px] text-[28px] leading-tight tracking-[0.01em] sm:text-[40px]">
            Creative work shaped through clarity, intention, and visual balance.
          </p>
          <ScrollCue />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-[52px] lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="max-w-3xl text-5xl leading-none tracking-tightish sm:text-7xl">
              Featured work
            </h2>
          </div>
          <Link href="/works" className="text-sm uppercase tracking-[0.18em] hover:opacity-55">
            See all projects
          </Link>
        </div>
        <FeaturedCarousel projects={featuredProjects} />
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-[52px]">
        <div className="relative overflow-hidden rounded-[36px] py-16 sm:py-20">
          <Image
            src="/home/contact-cta-background.jpg"
            alt="Abstract creative collaboration background"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#8080C0]/50" />
          <div className="relative px-6 sm:px-10">
            <p className="max-w-4xl text-4xl leading-tight tracking-tightish text-white drop-shadow-[0_2px_14px_rgba(35,18,18,0.25)] sm:text-[40px]">
            Available for selected freelance projects and creative collaborations.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-ink"
            >
              Let&apos;s talk
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
