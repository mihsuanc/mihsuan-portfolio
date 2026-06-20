import { PageTransition } from "@/components/PageTransition";
import { SectionLabel } from "@/components/SectionLabel";

export default function ContactPage() {
  return (
    <PageTransition className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionLabel>Contact</SectionLabel>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h1 className="text-balance text-6xl leading-[0.95] tracking-tightish sm:text-8xl">
            Let&apos;s make great ideas visible.
          </h1>
          <div className="mt-10 space-y-3 text-lg text-ink/72">
            <p>Email: mihsuan.c@gmail.com</p>
            <p>Base in Taipei, working internationally.</p>
            <p>Available for freelance projects and creative collaborations.</p>
          </div>
        </div>

        <form className="space-y-5 bg-lavender/70 p-5 sm:p-8">
          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-[0.18em] text-ink/55">Name</span>
            <input
              type="text"
              className="w-full border border-line bg-paper px-4 py-3 outline-none focus:border-ink"
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-[0.18em] text-ink/55">Email</span>
            <input
              type="email"
              className="w-full border border-line bg-paper px-4 py-3 outline-none focus:border-ink"
              placeholder="you@example.com"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-[0.18em] text-ink/55">Project Type</span>
            <input
              type="text"
              className="w-full border border-line bg-paper px-4 py-3 outline-none focus:border-ink"
              placeholder="Brand identity, product design, campaign..."
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-[0.18em] text-ink/55">Message</span>
            <textarea
              rows={6}
              className="w-full resize-none border border-line bg-paper px-4 py-3 outline-none focus:border-ink"
              placeholder="Tell me a little about the work, timeline, and what you want the design to make possible."
            />
          </label>
          <button type="button" className="w-full rounded-full bg-ink px-6 py-3 text-paper sm:w-auto">
            Send inquiry
          </button>
        </form>
      </div>
    </PageTransition>
  );
}
