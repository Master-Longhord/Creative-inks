import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Process | Creative Ink",
  description: "Discover our meticulous 5-step editorial process, from discovery and strategy to flawless execution.",
};

const steps = [
  {
    phase: "01",
    title: "Discovery",
    description: "We don't start writing until we understand your business as well as you do. We conduct deep-dive interviews, audit your existing materials, and analyze your competitors to uncover your unique market advantage."
  },
  {
    phase: "02",
    title: "Strategy",
    description: "Before a single public-facing word is written, we define the architecture of your brand voice. We establish the tone, core messaging pillars, and the psychological triggers that will resonate with your audience."
  },
  {
    phase: "03",
    title: "Writing",
    description: "This is where editorial precision meets strategic intent. Our writers draft the content, focusing on rhythm, clarity, and persuasive power. We obsess over every sentence, ensuring no word is wasted."
  },
  {
    phase: "04",
    title: "Review",
    description: "Quality is a collaborative process. We present the copy to you, explaining the rationale behind our choices. We then refine and polish based on your feedback until the narrative is flawless."
  },
  {
    phase: "05",
    title: "Delivery",
    description: "You receive clean, fully formatted copy ready for deployment, along with a comprehensive brand voice guide to ensure your team maintains consistency moving forward."
  }
];

export default function Process() {
  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48 pb-16">
        <div className="max-w-[700px]">
          <h1 className="mb-8 text-4xl md:text-[56px] tracking-tight leading-[1.1]">
            A method to the mastery.
          </h1>
          <p className="max-w-[600px] text-lg text-muted">
            Great writing is not a product of spontaneous inspiration. It is the result of a rigorous, repeatable editorial process.
          </p>
        </div>
      </SectionWrapper>

      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="h-px w-full bg-black/10 mb-16" />
      </div>

      <SectionWrapper className="pt-0">
        <div className="max-w-[800px]">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-6 md:gap-16 mb-16 last:mb-0">
              <div className="font-serif text-4xl md:text-5xl text-accent opacity-50 shrink-0">
                {step.phase}
              </div>
              <div>
                <h2 className="mb-4 font-serif text-3xl tracking-tight">{step.title}</h2>
                <p className="text-lg leading-relaxed max-w-[600px]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
