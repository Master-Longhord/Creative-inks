import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionWrapper({ children, className = "", id }: SectionWrapperProps) {
  return (
    <section id={id} className={`w-full py-12 md:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        {children}
      </div>
    </section>
  );
}
