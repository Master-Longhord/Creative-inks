import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Creative Ink",
  description: "Ready to elevate your brand voice? Contact Creative Ink for premium copywriting and editorial services.",
};

export default function Contact() {
  return (
    <>
      <SectionWrapper className="pt-32 md:pt-48 pb-16">
        <div className="grid gap-16 md:grid-cols-2">
          
          {/* Left Side */}
          <div>
            <h1 className="mb-8 text-4xl md:text-[56px] tracking-tight leading-[1.1]">
              Let&apos;s start the conversation.
            </h1>
            <p className="mb-12 max-w-[500px] text-lg text-muted">
              Whether you need a complete narrative overhaul or surgical copy refinements, we are ready to elevate your brand. 
            </p>
            
            <div className="space-y-6 border-t border-black/10 pt-8 max-w-[400px]">
              <div>
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-muted">Direct Inquiries</h3>
                <a href="mailto:hello@creativeink.studio" className="text-lg font-medium hover:text-accent transition-colors">
                  hello@creativeink.studio
                </a>
              </div>
              <div>
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-muted">Location</h3>
                <p className="text-lg font-medium">New York / Remote Worldwide</p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm">
            <form className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="border-b border-black/20 bg-transparent py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-muted">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="border-b border-black/20 bg-transparent py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all"
                  placeholder="john@company.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="project" className="text-sm font-bold uppercase tracking-wider text-muted">Project Details</label>
                <textarea 
                  id="project" 
                  rows={4}
                  className="border-b border-black/20 bg-transparent py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 transition-all resize-none"
                  placeholder="Tell us about your goals..."
                />
              </div>

              <Button type="button" className="w-[fit-content] mt-4">
                Submit Inquiry
              </Button>
            </form>
          </div>

        </div>
      </SectionWrapper>
    </>
  );
}
