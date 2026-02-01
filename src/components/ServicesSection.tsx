"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Server, Rocket } from "lucide-react";

const services = [
  {
    icon: <LayoutTemplate size={32} />,
    title: "Frontend Development",
    description: "Crafting beautiful, responsive, and interactive user interfaces using React, Next.js, and Tailwind CSS.",
    tags: ["React", "Next.js", "Tailwind", "Framer Motion"]
  },
  {
    icon: <Server size={32} />,
    title: "API Integration",
    description: "Seamlessly connecting your frontend to third-party APIs, Headless CMS, and backend services.",
    tags: ["REST API", "GraphQL", "Supabase", "Headless CMS"]
  },
  {
    icon: <Rocket size={32} />,
    title: "Performance & SEO",
    description: "Optimizing web applications for maximum speed, accessibility, and search engine visibility.",
    tags: ["Vercel", "Web Vitals", "SEO", "Optimization"]
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="container mx-auto px-4 py-16 md:py-24 bg-secondary/20 rounded-3xl my-10">
      <div className="text-center mb-16">
        <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="text-3xl font-bold tracking-tight mb-4 text-foreground"
        >
          What I Do
        </motion.h2>
        <motion.p 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.1 }}
           className="text-muted-foreground max-w-2xl mx-auto"
        >
           I help businesses grow by crafting high-quality digital experiences.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-8 bg-background border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          >
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            
            <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              {service.icon}
            </div>
            
            <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-2">
               {service.tags.map(tag => (
                   <span key={tag} className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                       {tag}
                   </span>
               ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
