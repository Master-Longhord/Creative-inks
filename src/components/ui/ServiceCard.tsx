interface ServiceCardProps {
  title: string;
  problem: string;
  delivered: string[];
  audience: string;
}

export function ServiceCard({ title, problem, delivered, audience }: ServiceCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-8 sm:p-10">
      <h3 className="mb-6 text-2xl tracking-tight">{title}</h3>
      
      <div className="mb-6 flex-1 space-y-4">
        <div>
          <h4 className="mb-1 text-sm font-bold uppercase tracking-wider text-muted">The Problem</h4>
          <p className="text-sm">{problem}</p>
        </div>
        
        <div>
          <h4 className="mb-1 text-sm font-bold uppercase tracking-wider text-muted">Who It&apos;s For</h4>
          <p className="text-sm">{audience}</p>
        </div>
        
        <div>
          <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted">What&apos;s Delivered</h4>
          <ul className="list-inside list-disc text-sm">
            {delivered.map((item, i) => (
              <li key={i} className="mb-1">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
