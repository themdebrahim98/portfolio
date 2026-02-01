import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl?: string;
  tags: string[];
  href: string;
}

export function ProjectCard({ 
  title, 
  description, 
  imageUrl, 
  tags,
  href
}: ProjectCardProps) {
  return (
    <div className="group rounded-lg border border-border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md overflow-hidden flex flex-col h-full">
      <div className="relative h-48 w-full bg-muted overflow-hidden">
        {imageUrl ? (
           <Image 
             src={imageUrl} 
             alt={title} 
             fill 
             className="object-cover transition-transform duration-300 group-hover:scale-105"
           />
        ) : (
            <div className="flex h-full w-full items-center justify-center bg-secondary/50 text-muted-foreground">
                <span className="text-sm font-medium">No Image</span>
            </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold leading-none tracking-tight mb-2">
            <Link href={href} className="hover:underline underline-offset-4 focus:outline-none focus:underline">{title}</Link>
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span 
              key={tag} 
              className="inline-flex items-center rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="mt-auto pt-4">
             <Link href={href} className="w-full" tabIndex={-1}>
                <Button className="w-full" variant="outline">View Project</Button>
             </Link>
        </div>
      </div>
    </div>
  );
}
