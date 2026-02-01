"use client";

import { AboutSection } from "@/components/AboutSection";
import { Button } from "@/components/Button";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { TypewriterEffect } from "@/components/TypewriterEffect";
import { HeroBackground } from "@/components/HeroBackground";
import { projects } from "@/lib/data";
import { motion } from "framer-motion";

export default function Home() {

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center space-y-10 py-24 text-center md:py-32 bg-background relative overflow-hidden min-h-[calc(100vh-4rem)]">
        <HeroBackground />
        {/* Creative Background Elements */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.5 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 2, ease: "easeOut" }}
           className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-500/30 dark:bg-purple-500/20 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-float" 
        />
        <motion.div 
           initial={{ opacity: 0, scale: 0.5 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
           className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/30 dark:bg-cyan-500/20 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-float" 
           style={{ animationDuration: '8s' }}
        />
        <motion.div 
           initial={{ opacity: 0, scale: 0.5 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}
           className="absolute top-[20%] left-[30%] w-[300px] h-[300px] bg-pink-500/30 dark:bg-pink-500/20 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-float" 
           style={{ animationDuration: '10s' }}
        />

        <div className="space-y-6 px-4 relative z-10 max-w-4xl flex flex-col items-center">
            {/* Status Badge */}
            <motion.div
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5 }}
               className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/50 text-sm text-muted-foreground backdrop-blur-sm"
            >
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
               </span>
               Available for Work
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl bg-linear-to-r from-foreground via-foreground/50 to-foreground bg-[length:200%_auto] bg-clip-text text-transparent animate-shine"
            >
              Hi, I'm MD Ebrahim
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mx-auto max-w-[700px] text-muted-foreground md:text-xl h-24 sm:h-auto font-medium"
            >
              <div className="text-xl sm:text-2xl md:text-3xl text-primary mb-2">
                <TypewriterEffect 
                  texts={[
                    "Frontend Developer",
                    "React.js Specialist",
                    "Next.js Architect",
                    "UI/UX Enthusiast"
                  ]} 
                />
              </div>
              <p>
                Building scalable, high-performance web applications with 2.4+ years of experience.
              </p>
            </motion.div>
        </div>
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.6 }}
           className="flex flex-col sm:flex-row gap-4 relative z-10"
        >
          <Button size="lg" className="px-8" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth'})}>
            View Projects
          </Button>
          <Button variant="outline" size="lg" className="px-8 z-10" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>Contact Me</Button>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1, duration: 1 }}
           className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
             <div className="animate-bounce p-2 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm text-muted-foreground">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
             </div>
        </motion.div>
      </section>

      <SkillsMarquee />
      
      <AboutSection />
      
      <ExperienceSection />
      
      <ServicesSection />

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4 py-16 md:py-24">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="mb-12 text-center md:text-left"
        >
            <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Work</h2>
             <p className="text-muted-foreground w-full md:w-2/3 mx-auto md:mx-0">
              Here are some of the projects I've worked on. Each project represents a unique challenge and solution.
            </p>
        </motion.div>
        
        <motion.div 
           initial="hidden"
           whileInView="show"
           viewport={{ once: true, margin: "-100px" }}
           variants={{
             hidden: { opacity: 0 },
             show: {
               opacity: 1,
               transition: {
                 duration: 0.5
               }
             }
           }}
        >
           <ProjectCarousel projects={projects} />
        </motion.div>
      </section>
      
      <ContactSection />
      
      <Footer />
    </main>
  );
}
