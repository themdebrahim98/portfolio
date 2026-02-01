"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";
import { ArrowRight, Code2, Coffee, Laptop } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="container mx-auto px-4 py-16 md:py-24 bg-secondary/30 rounded-3xl my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight mb-6">About Me</h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              Hello! I'm <strong>Md Ebrahim</strong>, a dedicated <strong>Frontend Developer</strong> based in Kolkata, India.
              I specialize in building scalable, high-performance web applications using <strong>React.js</strong> and <strong>Next.js</strong>.
            </p>
            <p>
              With over <strong>2.4 years of professional experience</strong>, I possess strong expertise in creating clean, reusable UI components, 
              integrating REST APIs, and optimizing application performance. I thrive in Agile environments and have implemented secure payment integrations like Stripe.
            </p>
            <p>
              I am passionate about bridging the gap between engineering and design, ensuring every product I build is not only functional but also visually stunning and user-friendly.
            </p>
          </div>
          
          <div className="mt-8 flex gap-4">
             <a href="https://drive.google.com/file/d/18c_SXCE1v-7L8kLA0WDa094JwiIj-OZp/view?usp=sharing" target="_blank" rel="noopener noreferrer">
               <Button className="gap-2">
                  Download Resume <ArrowRight size={16} />
               </Button>
             </a>
          </div>
        </motion.div>

        {/* Visual / Stats */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
             <div className="bg-background p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center space-y-2 hover:border-primary/50 transition-colors">
                 <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                    <Code2 size={24} />
                 </div>
                 <h3 className="text-3xl font-bold">2.4+</h3>
                 <p className="text-sm text-muted-foreground">Years of Experience</p>
             </div>
             
             <div className="bg-background p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center space-y-2 hover:border-primary/50 transition-colors">
                 <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                    <Laptop size={24} />
                 </div>
                 <h3 className="text-3xl font-bold">20+</h3>
                 <p className="text-sm text-muted-foreground">Projects Delivered</p>
             </div>

             <div className="bg-background p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center space-y-2 hover:border-primary/50 transition-colors">
                 <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                    <Coffee size={24} />
                 </div>
                 <h3 className="text-3xl font-bold">100%</h3>
                 <p className="text-sm text-muted-foreground">Client Satisfaction</p>
             </div>

             <div className="bg-background p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center text-center space-y-2 hover:border-primary/50 transition-colors">
                  {/* Decorative Box */}
                 <div className="h-full w-full flex items-center justify-center text-center">
                    <p className="text-xl font-handwriting rotate-[-5deg] text-primary">
                      Let's build something amazing!
                    </p>
                 </div>
             </div>
        </motion.div>
      </div>
    </section>
  );
}
