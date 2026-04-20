import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-beige-soft">
      <SectionWrapper>
        <div className="flex flex-col items-center justify-between text-center md:flex-row md:text-left">
          <div className="mb-8 md:mb-0">
            <Link href="/" className="mb-2 block font-serif text-2xl font-bold tracking-tight text-black">
              Creative Ink
            </Link>
            <p className="max-w-[400px] text-sm text-muted">
              Premium editorial and writing services for brands that demand a bold, sophisticated voice.
            </p>
          </div>
          
          <ul className="flex flex-col gap-4 sm:flex-row sm:gap-8">
            <li><Link href="/services" className="text-sm text-black hover:text-accent">Services</Link></li>
            <li><Link href="/portfolio" className="text-sm text-black hover:text-accent">Portfolio</Link></li>
            <li><Link href="/contact" className="text-sm text-black hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div className="mt-16 border-t border-black/10 pt-8 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} Creative Ink. All rights reserved.
        </div>
      </SectionWrapper>
    </footer>
  );
}
