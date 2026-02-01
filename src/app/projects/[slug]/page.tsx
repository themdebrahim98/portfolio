import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Button } from "@/components/Button";
import { ArrowLeft, Github, Globe } from "lucide-react";

import { Metadata } from "next";

// ... existing imports

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
        title: project.title,
        description: project.description,
        images: project.image ? [{ url: project.image }] : [],
    }
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-24 min-h-screen">
      <Link href="/#projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Projects
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Project Image */}
        <div className="relative h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden border border-border bg-muted">
           {project.image ? (
             <Image 
                src={project.image} 
                alt={project.title} 
                fill 
                className="object-cover"
                priority
             />
           ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                 No Image
              </div>
           )}
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-center space-y-6">
           <div>
             <h1 className="text-4xl font-bold tracking-tight mb-4">{project.title}</h1>
             <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                   <span key={tag} className="inline-flex items-center rounded-md bg-secondary px-2.5 py-0.5 text-sm font-medium text-secondary-foreground">
                      {tag}
                   </span>
                ))}
             </div>
           </div>

           <p className="text-lg text-muted-foreground leading-relaxed">
             {project.longDescription}
           </p>

           <div className="flex flex-wrap gap-4 pt-4">
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <Button className="gap-2">
                     <Globe size={16} />
                     Live Demo
                  </Button>
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2">
                     <Github size={16} />
                     View Code
                  </Button>
                </a>
              )}
           </div>
        </div>
      </div>
    </main>
  );
}
