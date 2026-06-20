import { PageTransition } from "@/components/PageTransition";
import { SectionLabel } from "@/components/SectionLabel";
import Image from "next/image";

const tools = [
  "Photoshop",
  "Illustrator",
  "Adobe XD",
  "InDesign",
  "Premiere Pro",
  "After Effects",
  "Adobe Creative Suite",
  "Figma",
  "Canva",
  "Final Cut Pro",
  "Gemini",
  "ChatGPT",
  "Codex",
  "Asana",
  "Trello"
];
const professionalExperiences = [
  {
    company: "Cofit",
    role: "Senior Designer｜2024.10 – Present",
    items: [
      {
        title: "AI-Driven Visual Production",
        points: [
          "Integrated AI tools such as GPT, Gemini, and Claude into design workflows to accelerate visual production processes.",
          "Reduced time and cost spent on product photography and stock asset sourcing through AI-generated imagery.",
          "Enabled social media teams to independently create scalable visual assets using AI-assisted systems."
        ]
      },
      {
        title: "Performance Marketing Design",
        points: [
          "Collaborated with marketing teams on A/B testing strategies to identify effective visual approaches for target audiences.",
          "Optimized advertising creatives based on user engagement and campaign performance data.",
          "Produced digital marketing assets focused on conversion and audience retention."
        ]
      },
      {
        title: "Brand Identity & Visual Refresh",
        points: [
          "Supported the renewal of brand CIS and visual identity systems to strengthen professionalism and brand trust.",
          "Extended updated branding across digital campaigns, print materials, and external partnership assets.",
          "Ensured cohesive brand experiences across online and offline touchpoints."
        ]
      },
      {
        title: "Design Workflow Optimization",
        points: [
          "Introduced workflow management tools such as Asana to streamline project communication and task tracking.",
          "Established clearer design requests and production processes across cross-functional teams.",
          "Improved collaboration efficiency and reduced bottlenecks within the creative workflow."
        ]
      }
    ]
  },
  {
    company: "ShopBack",
    role: "Creative Designer, Hong Kong Market｜2022.10 – 2024.03",
    items: [
      {
        title: "Hong Kong Market Brand Visual Direction",
        points: [
          "Defined localized visual strategies for the Hong Kong market while aligning with global brand guidelines.",
          "Developed marketing assets across digital and offline channels to support regional growth campaigns.",
          "Contributed to the Hong Kong market achieving the highest annual growth performance globally."
        ]
      },
      {
        title: "Campaign & Promotional Design",
        points: [
          "Led creative development for seasonal campaigns, shopping festivals, and membership programs.",
          "Standardized recurring campaign visuals through template-based systems to improve production efficiency.",
          "Enhanced campaign recognition and user familiarity through consistent visual communication."
        ]
      },
      {
        title: "App Visual Optimization",
        points: [
          "Reorganized in-app promotional placements based on marketing performance data and user behavior insights.",
          "Improved visibility of priority campaigns and optimized information hierarchy within the app experience.",
          "Worked cross-functionally with marketing teams to align business goals and user engagement strategies."
        ]
      },
      {
        title: "Outdoor Advertising Design",
        points: [
          "Designed large-scale OOH advertising materials, including buses, taxis, and subway station placements.",
          "Increased brand awareness and visibility in highly competitive urban environments.",
          "Adapted campaign visuals for multiple formats and physical production specifications."
        ]
      }
    ]
  },
  {
    company: "PressLogic",
    role: "Creative / Graphic Designer, Hong Kong Market｜2020.12 – 2022.10",
    items: [
      {
        title: "Financial Media Visual Direction",
        points: [
          "Led visual design direction for BusinessFocus Hong Kong, establishing a professional and trustworthy financial media identity.",
          "Maintained visual consistency across website, editorial, and social media platforms.",
          "Collaborated closely with editorial teams to enhance readability and audience engagement."
        ]
      },
      {
        title: "Social Media Content Design",
        points: [
          "Transformed complex international and financial news into visually digestible social content.",
          "Contributed to audience growth, helping the platform exceed 100K followers.",
          "Created high-volume daily content while maintaining brand consistency and fast turnaround times."
        ]
      },
      {
        title: "Design System & Canva Templates",
        points: [
          "Built reusable Canva templates and modular design systems for social media teams.",
          "Improved workflow efficiency and enabled faster publishing of breaking news content.",
          "Reduced repetitive design workload through scalable template solutions."
        ]
      },
      {
        title: "Event & Offline Collateral Design",
        points: [
          "Designed key visuals and event collaterals for large-scale offline business events and award ceremonies.",
          "Produced assets including stage backdrops, photo walls, trophies, attendee badges, and printed materials.",
          "Supported events with participation from over 20 partner companies, increasing overall brand exposure."
        ]
      }
    ]
  },
  {
    company: "Glory Kingdom Corp.",
    role: "Graphic Designer｜2017.01 – 2020.12",
    items: [
      {
        title: "Packaging Design",
        points: [
          "Designed premium health supplement packaging with strong shelf visibility while maintaining compliance with healthcare and legal regulations.",
          "Developed packaging systems aligned with brand positioning to enhance product value perception and consumer trust.",
          "Collaborated with marketing and product teams to ensure visual consistency across product lines."
        ]
      },
      {
        title: "Retail & Pharmacy Marketing Design",
        points: [
          "Created large-scale in-store marketing materials, including wall graphics, lightboxes, and promotional displays for pharmacy channels.",
          "Strengthened brand visibility and product recognition through offline retail advertising design.",
          "Adapted visual assets for different retail environments and campaign requirements."
        ]
      },
      {
        title: "Nutrition & Educational Content Design",
        points: [
          "Simplified complex medical and nutrition information into accessible visual content for consumers.",
          "Designed educational materials such as brochures, DM, and presentation boards used by nutritionists and pharmacists.",
          "Improved communication effectiveness between healthcare professionals and end users through clear information design."
        ]
      },
      {
        title: "Video Editing & Motion Content",
        points: [
          "Produced annual brand videos and product performance recap videos for corporate presentations and marketing usage.",
          "Handled video editing, motion graphics, and post-production to strengthen brand professionalism.",
          "Supported internal and external communication through multimedia storytelling."
        ]
      }
    ]
  }
];

export default function AboutPage() {
  return (
    <PageTransition className="mx-auto max-w-7xl px-6 py-16 sm:px-[52px] sm:py-24">
      <SectionLabel>About</SectionLabel>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-lavender">
          <Image
            src="/about/mi-hsuan-portrait.jpg"
            alt="Portrait placeholder for Mi Hsuan"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-6 text-lg leading-7 text-ink/72">
          <p>
            Mi Hsuan Chen is a Taiwan-based Creative Designer with experience across e-commerce,
            media, healthcare, and brand-focused industries.
          </p>
          <p>
            Her background spans campaign visuals, digital creative, social content, packaging
            design, and OOH advertising, with a strong focus on creating thoughtful visual
            communication that balances aesthetics, clarity, and business goals.
          </p>
          <p>
            Having worked with international teams and fast-paced marketing environments, she is
            experienced in developing creative assets across both digital and physical platforms.
            She values adaptable workflows, cross-functional collaboration, and design systems that
            can scale across campaigns and brands.
          </p>
          <p>
            Currently working as an in-house creative designer while also taking on freelance
            projects, Mi Hsuan is always interested in thoughtful collaborations and new creative
            challenges.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-10 md:grid-cols-3">
        <section className="md:col-span-2">
          <h2 className="mb-8 text-3xl tracking-tightish">Professional Experience</h2>
          <div>
            {professionalExperiences.map((experience) => (
              <details key={experience.company} className="group border-t border-line py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 marker:hidden">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[0.01em]">
                      {experience.company}
                    </h3>
                    <p className="mt-1 text-base leading-7 text-ink/62">{experience.role}</p>
                  </div>
                  <span className="text-2xl leading-none text-ink/45 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-8 space-y-8">
                  {experience.items.map((item) => (
                    <div key={item.title}>
                      <h4 className="text-lg font-semibold leading-7 text-ink">{item.title}</h4>
                      <ul className="mt-3 space-y-3 text-base leading-6 text-ink/68">
                        {item.points.map((point) => (
                          <li key={point} className="pl-1">
                            ・{point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-lavender/70 p-6">
          <h2 className="mb-6 text-3xl tracking-tightish">Tools</h2>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool} className="rounded-full border border-ink/20 px-4 py-2 text-sm">
                {tool}
              </span>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
