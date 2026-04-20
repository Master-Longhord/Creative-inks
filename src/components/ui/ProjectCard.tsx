import Link from "next/link";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  slug: string;
  category: string;
  description: string;
  imageUrl?: string;
}

export function ProjectCard({ title, slug, category, description, imageUrl }: ProjectCardProps) {
  return (
    <Link href={`/portfolio/${slug}`} className="group block">
      <div className="mb-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-beige-soft transition-colors duration-300 group-hover:bg-[#dfd7cc] relative">
         {imageUrl && (
           <Image src={imageUrl} alt={title} fill className="object-cover" />
         )}
      </div>
      <h3 className="mb-2 text-2xl tracking-tight transition-colors duration-300 group-hover:text-accent">
        {title}
      </h3>
      <p className="mb-1 text-sm font-medium text-muted">{category}</p>
      <p className="line-clamp-2 max-w-[600px] text-sm">{description}</p>
    </Link>
  );
}
