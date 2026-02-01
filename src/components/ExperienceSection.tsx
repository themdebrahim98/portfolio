"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experienceData } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="container mx-auto px-4 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">My Journey</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A timeline of my professional experience and education.
        </p>
      </motion.div>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-border md:left-1/2 md:-ml-[1px]" />

        <div className="space-y-12">
          {experienceData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Icon Marker */}
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-muted text-muted-foreground md:left-1/2 md:-ml-5 z-10">
                {item.type === "work" ? <Briefcase size={16} /> : <GraduationCap size={16} />}
              </div>

              {/* Content Card */}
              <div className="ml-12 md:ml-0 md:w-1/2">
                 <div className={`p-6 bg-card border border-border rounded-xl shadow-sm ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                 }`}>
                    <span className="inline-block px-3 py-1 mb-2 text-xs font-medium rounded-full bg-primary/10 text-primary">
                        {item.period}
                    </span>
                    <h3 className="text-lg font-bold text-foreground mb-1">{item.role}</h3>
                    <div className="text-sm font-medium text-muted-foreground mb-4">{item.company}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                    </p>
                 </div>
              </div>
              
              {/* Spacer for the other side */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
