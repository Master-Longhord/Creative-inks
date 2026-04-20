import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

// Mock database for specific project data
const projectData: Record<string, any> = {
  "luxury-skincare-brand": {
    title: "Ascend Skincare",
    clientType: "Luxury Skincare Brand",
    headline: "Translating botanical science into a language of pure luxury and indulgence.",
    problem: "Ascend Skincare had groundbreaking formulas but their product descriptions read like a chemistry textbook. The scientific jargon was intimidating their target demographic, preventing the brand from commanding the premium price point the products deserved.",
    solution: "We reimagined their entire brand lexicon. By shifting the focus from 'ingredients' to 'rituals' and 'outcomes,' we created a sensory-rich narrative. We maintained scientific credibility while wrapping it in evocative, high-end editorial prose.",
    sample: "True radiance is not manufactured; it is cultivated. The Midnight Botanical Elixir harnesses the restorative power of night-blooming jasmine and cold-pressed marula oil, working in synergy with your skin's natural circadian rhythms. Awaken to a complexion that doesn't just look younger, but feels profoundly reborn."
  },
  "fintech-startup": {
    title: "Lumina Finance",
    clientType: "Fintech Startup",
    headline: "Uncomplicating the future of wealth management for the modern investor.",
    problem: "Lumina's platform was robust, but their messaging was drowning in financial jargon. Potential users felt overwhelmed by the technical details of algorithmic trading and tax-loss harvesting, leading to high bounce rates on the homepage.",
    solution: "We stripped away the complexity. We rewrote their core website copy to focus on the emotional freedom that financial security brings, framing their complex tools simply as 'intelligent invisible assistants.' The tone became confident, clear, and reassuring.",
    sample: "Wealth shouldn't require a master's degree to manage. Lumina works quietly in the background of your life—optimizing your portfolio, minimizing your tax burden, and securing your future. You focus on living; we'll focus on the algorithms."
  },
  "personal-brand": {
    title: "Marcus Wade",
    clientType: "Personal Brand (Consultant)",
    headline: "Transforming a quiet executive into an industry-commanding thought leader.",
    problem: "Marcus had 20 years of C-suite experience but zero digital presence. He needed to pivot into high-ticket consulting, but his LinkedIn profile and personal website simply looked like a standard resume.",
    solution: "We built a thought leadership platform. We drafted a core manifesto, redefined his personal brand voice to be 'authoritative yet accessible,' and ghostwrote a series of provocative op-eds that challenged industry norms, instantly positioning him as an expert.",
    sample: "Leadership is rarely about having the right answers; it is entirely about asking the most dangerous questions. The moment a company believes it has optimized its culture is the exact moment it begins its decline. True innovation requires a constant, uncomfortable friction."
  },
  "e-commerce-fashion-brand": {
    title: "Aura Collection",
    clientType: "E-commerce Fashion Brand",
    headline: "Crafting desire through minimalist, evocative product storytelling.",
    problem: "Aura's minimalist clothing line was visually stunning, but the website copy was purely functional. It listed fabric blends and sizing but failed to capture the 'cool factor' and lifestyle aspiration of the brand.",
    solution: "We implemented an editorial product copy strategy. Instead of selling clothes, we sold the attitude. We kept paragraphs incredibly sparse—often just two sentences—using tight, rhythmic pacing to mimic the effortless nature of the garments.",
    sample: "Not just another trench coat. The Obsidian Trench is cut from water-resistant, Japanese-milled cotton and tailored with razor-sharp precision. It is the only layer you need when the city turns cold. Effortless. Uncompromising. Yours."
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectData[slug];
  
  if (!project) {
    return { title: 'Project Not Found' };
  }
  
  return {
    title: `${project.title} | Creative Ink`,
    description: project.headline,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectData[slug];

  if (!project) {
    notFound();
  }

  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48 pb-16">
        <div className="mb-16">
          <p className="mb-4 text-sm font-bold uppercase tracking-wider text-muted">{project.clientType}</p>
          <h1 className="max-w-[900px] text-4xl md:text-[56px] tracking-tight leading-[1.1]">
            {project.headline}
          </h1>
        </div>
        
        <div className="h-px w-full bg-black/10" />
      </SectionWrapper>

      <SectionWrapper className="pt-0">
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          {/* Sidebar / Metadata */}
          <div className="flex flex-col gap-8 border-b border-black/10 pb-12 md:border-b-0 md:pb-0 md:border-r md:pr-8">
            <div>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">Client</h3>
              <p className="text-lg font-medium">{project.title}</p>
            </div>
            <div>
               <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">Services</h3>
               <p className="text-lg font-medium">Strategy, Copywriting</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col gap-16">
            <div>
              <h2 className="mb-6 font-serif text-3xl tracking-tight">The Problem</h2>
              <p className="max-w-[600px] text-lg leading-relaxed">{project.problem}</p>
            </div>
            
            <div>
              <h2 className="mb-6 font-serif text-3xl tracking-tight">The Solution</h2>
              <p className="max-w-[600px] text-lg leading-relaxed">{project.solution}</p>
            </div>

            <div>
              <h2 className="mb-8 font-serif text-3xl tracking-tight bg-beige-soft inline-block px-4 py-1 -ml-4 rounded-full">Writing Sample</h2>
              <blockquote className="border-l-2 border-black pl-6 md:pl-8 py-2 max-w-[700px]">
                <p className="font-serif text-xl md:text-2xl leading-relaxed italic text-black/80">
                  &quot;{project.sample}&quot;
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="text-center pt-8">
         <Button href="/portfolio" variant="secondary">Back to Portfolio</Button>
      </SectionWrapper>
    </>
  );
}
