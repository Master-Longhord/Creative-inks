import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Creative Ink",
  description: "A curated selection of our finest writing work across luxury goods, finance, and personal branding.",
};

const projects = [
  {
    title: "Ascend Skincare",
    slug: "luxury-skincare-brand",
    category: "Luxury Skincare Brand",
    description: "Elevating the tone for a premium botanical skincare line."
  },
  {
    title: "Lumina Finance",
    slug: "fintech-startup",
    category: "Fintech Startup",
    description: "Simplifying complex financial products into accessible, high-converting editorial content."
  },
  {
    title: "Marcus Wade",
    slug: "personal-brand",
    category: "Personal Brand (Consultant)",
    description: "Positioning a former executive as an authoritative voice in leadership and strategy."
  },
  {
    title: "Aura Collection",
    slug: "e-commerce-fashion-brand",
    category: "E-commerce Fashion Brand",
    description: "Crafting sensory, evocative product descriptions that drive impulse and desire."
  }
];

export default function Portfolio() {
  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48 pb-16">
        <div className="max-w-[700px]">
          <h1 className="mb-8 text-4xl md:text-[56px] tracking-tight leading-[1.1]">
            Our private collection.
          </h1>
          <p className="max-w-[600px] text-lg text-muted">
            A curated selection of our finest work across luxury goods, finance, and personal branding. We let the words speak for themselves.
          </p>
        </div>
      </SectionWrapper>

      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="h-px w-full bg-black/10 mb-16" />
      </div>

      <SectionWrapper className="pt-0">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project) => (
             <ProjectCard
               key={project.slug}
               title={project.title}
               slug={project.slug}
               category={project.category}
               description={project.description}
             />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
