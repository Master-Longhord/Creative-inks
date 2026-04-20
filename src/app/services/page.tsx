import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Creative Ink",
  description: "Strategic narratives that command attention. Explore our Brand Voice, Website Copywriting, and Editorial services.",
  keywords: "brand strategy, website copywriting, editorial writing, thought leadership",
};

const services = [
  {
    title: "Brand Voice & Strategy",
    problem: "When your brand sounds like everyone else, you compete purely on price. Inconsistent messaging dilutes market impact and confuses potential clients.",
    delivered: [
      "Core Brand Narrative & Positioning",
      "Tone of Voice Guide",
      "Key Messaging Framework",
      "Brand Archetype Definition"
    ],
    audience: "Founders, executives, and marketing teams launching new brands or navigating a critical rebrand."
  },
  {
    title: "Website Copywriting",
    problem: "You have beautiful design, but visitors aren't converting. High traffic with low conversion is the direct result of weak, unfocused copy that fails to guide the user.",
    delivered: [
      "Homepage Narrative Flow",
      "Conversion-Optimized Landing Pages",
      "About & Services Core Pages",
      "UX Microcopy for Digital Products"
    ],
    audience: "Established businesses, ambitious startups, and e-commerce brands needing a digital refresh."
  },
  {
    title: "Editorial & Blog Writing",
    problem: "You have industry expertise, but no time to formalize it into compelling thought leadership, leaving you behind competitors who publish consistently.",
    delivered: [
      "In-depth Industry Articles",
      "Founder Op-eds & Manifestos",
      "Whitepapers & Industry Reports",
      "Email Newsletter Sequences"
    ],
    audience: "Thought leaders, B2B service providers, and niche technical publications."
  }
];

export default function Services() {
  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48 pb-16">
        <div className="max-w-[700px]">
          <h1 className="mb-8 text-4xl md:text-[56px] tracking-tight leading-[1.1]">
            Words that build empires.
          </h1>
          <p className="max-w-[600px] text-lg text-muted">
            We don&apos;t just string words together. We build strategic narratives that command attention and drive measurable business outcomes.
          </p>
        </div>
      </SectionWrapper>

      {services.map((service, index) => (
        <SectionWrapper key={index} className={index % 2 !== 0 ? "bg-white" : ""}>
          <div className="max-w-[800px] mx-auto">
            <h2 className="mb-12 text-3xl md:text-[40px] tracking-tight">{service.title}</h2>
            
            <div className="flex flex-col gap-12">
              <div>
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted">The Problem</h3>
                <p className="max-w-[600px] text-lg leading-relaxed">{service.problem}</p>
              </div>
              
              <div className="h-px bg-black/10 w-full" />
              
              <div>
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted">Who It&apos;s For</h3>
                <p className="max-w-[600px] text-lg leading-relaxed">{service.audience}</p>
              </div>

              <div className="h-px bg-black/10 w-full" />
              
              <div>
                <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-muted">What&apos;s Delivered</h3>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {service.delivered.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span className="text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </SectionWrapper>
      ))}

      <SectionWrapper className="bg-black text-white text-center">
        <h2 className="mb-8 text-3xl md:text-[40px] tracking-tight text-white max-w-[700px] mx-auto leading-tight">
          Not sure which service fits your current needs?
        </h2>
        <Button href="/contact" variant="inverted">
          Let&apos;s Discuss
        </Button>
      </SectionWrapper>
    </>
  );
}
