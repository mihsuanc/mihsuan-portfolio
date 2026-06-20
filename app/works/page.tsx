import { PageTransition } from "@/components/PageTransition";
import { ProjectFilter } from "@/components/ProjectFilter";
import { SectionLabel } from "@/components/SectionLabel";

export default function WorksPage() {
  return (
    <PageTransition className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionLabel>Works</SectionLabel>
      <ProjectFilter />
    </PageTransition>
  );
}
