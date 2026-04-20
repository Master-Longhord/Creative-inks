import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Creative Ink",
  description: "We believe that good writing is good business. The rigorous standards of high-end journalism and luxury publishing.",
};

export default function About() {
  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48 pb-16">
        <div className="max-w-[700px]">
          <h1 className="mb-8 text-4xl md:text-[56px] tracking-tight leading-[1.1]">
            We believe that good writing is good business.
          </h1>
          <p className="max-w-[600px] text-lg text-muted">
            Creative Ink was founded on a singular premise: that the most powerful brands are built on exceptional editorial standards.
          </p>
        </div>
      </SectionWrapper>

      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="h-px w-full bg-black/10 mb-16" />
      </div>

      <SectionWrapper className="pt-0">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-3xl tracking-tight">Our Philosophy</h2>
            <div className="space-y-6 max-w-[500px]">
              <p className="text-lg leading-relaxed">Most agencies treat copy as an afterthought—something to fill the empty spaces left by design. We see it as the foundation of your entire business strategy.</p>
              <p className="text-lg leading-relaxed">We write for brands that refuse to sound generic. Our team brings the rigorous standards of high-end journalism and luxury publishing to the world of corporate communications, tech startups, and personal branding.</p>
              <p className="text-lg leading-relaxed font-medium">Clarity is power. Restraint is luxury. Every word must earn its place.</p>
            </div>
          </div>
          
          <div className="bg-beige-soft p-12 rounded-2xl flex flex-col justify-center">
            <blockquote className="border-l-2 border-black pl-8">
              <p className="font-serif text-2xl leading-relaxed italic mb-6">
                &quot;The difference between the almost right word and the right word is really a large matter—it&apos;s the difference between the lightning bug and the lightning.&quot;
              </p>
              <footer className="text-sm font-bold uppercase tracking-wider text-muted">— Mark Twain</footer>
            </blockquote>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
