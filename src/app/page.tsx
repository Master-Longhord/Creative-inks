import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProjectCard } from "@/components/ui/ProjectCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative Ink | Premium Writing Agency",
  description: "Elevating powerful ideas through editorial precision. A high-end writing agency for visionary brands.",
  keywords: "writing agency, copywriter, editorial, premium content, luxury brand voice, copywriting",
};

export default function Home() {
  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48">
        <div className="max-w-[700px]">
          <h1 className="mb-8 text-4xl md:text-[56px] tracking-tight leading-[1.1]">
            Elevating powerful ideas through editorial precision.
          </h1>
          <p className="mb-8 max-w-[600px] text-lg text-muted">
            We are a premium writing agency that crafts bold, sophisticated narratives for visionary brands. Let your voice lead the industry.
          </p>
          <div className="flex gap-4">
            <Button href="/contact">Start a Project</Button>
            <Button href="/portfolio" variant="secondary">View Our Work</Button>
          </div>
        </div>
      </SectionWrapper>

      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="h-px w-full bg-black/10" />
      </div>

      <SectionWrapper>
        <div className="mb-12 md:mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[600px]">
            <h2 className="mb-4 text-3xl md:text-[40px] tracking-tight">Our Expertise</h2>
            <p className="text-muted">Specialized writing services designed to elevate your brand&apos;s story and market position.</p>
          </div>
          <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors hover:text-accent">
            All Services <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          <ServiceCard
            title="Brand Voice & Strategy"
            problem="Inconsistent messaging dilutes market impact."
            delivered={["Core Brand Narrative", "Tone of Voice Guide", "Key Messaging Framework"]}
            audience="Founders and marketing teams launching new brands."
          />
          <ServiceCard
            title="Website Copywriting"
            problem="High traffic, low conversion due to weak copy."
            delivered={["Homepage & Landing Pages", "About & Services Pages", "UX Microcopy"]}
            audience="Established businesses needing a digital refresh."
          />
          <ServiceCard
            title="Editorial & Blog Writing"
            problem="Struggling to maintain thought leadership."
            delivered={["In-depth Articles", "Founder Op-eds", "Industry Reports"]}
            audience="Thought leaders and publications."
          />
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <div className="mb-12 md:mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[600px]">
            <h2 className="mb-4 text-3xl md:text-[40px] tracking-tight">Selected Work</h2>
            <p className="text-muted">Explore how we have transformed brand narratives across various industries.</p>
          </div>
          <Link href="/portfolio" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors hover:text-accent">
             Full Portfolio <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
           <ProjectCard
             title="Ascend Skincare"
             slug="luxury-skincare-brand"
             category="Luxury Skincare Brand"
             description="Elevating the tone for a premium botanical skincare line."
           />
           <ProjectCard
             title="Lumina Finance"
             slug="fintech-startup"
             category="Fintech Startup"
             description="Simplifying complex financial products into accessible editorial content."
           />
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-12 md:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="mb-6 text-3xl md:text-[40px] tracking-tight">Why Creative Ink?</h2>
            <p className="max-w-[600px] text-muted">We don&apos;t just write—we design narratives. Understanding the intersection of business strategy and high-end prose is our singular advantage.</p>
          </div>
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="mb-2 text-xl font-bold border-l-2 border-accent pl-4 tracking-tight">Editorial Quality</h3>
              <p className="text-sm leading-relaxed max-w-[600px]">We approach every project with the rigor of a prestigious publication, ensuring your copy is polished to perfection.</p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-bold border-l-2 border-accent pl-4 tracking-tight">Strategic Depth</h3>
              <p className="text-sm leading-relaxed max-w-[600px]">Words without strategy are just noise. We map your messaging to your primary business objectives.</p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-bold border-l-2 border-accent pl-4 tracking-tight">Refined Minimalism</h3>
              <p className="text-sm leading-relaxed max-w-[600px]">Saying more with less. We strip away the unnecessary, leaving only the most powerful ideas behind.</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-black text-white text-center">
        <h2 className="mb-8 text-3xl md:text-[40px] tracking-tight text-white max-w-[700px] mx-auto leading-tight">
          Ready to define your brand&apos;s most powerful voice?
        </h2>
        <Button href="/contact" variant="inverted">
          Contact Us
        </Button>
      </SectionWrapper>
    </>
  );
}
