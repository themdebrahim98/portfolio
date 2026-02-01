"use client";


const skills = [
  "React.js", "Next.js", "TypeScript", "JavaScript", "Material UI", 
  "Tailwind CSS", "Redux", "Context API","Hooks", "Firebase", "REST APIs", 
  "Stripe", "Git", "GitHub", "Jira", "HTML5", "CSS3"
];

export function SkillsMarquee() {
  return (
    <section className="py-20 overflow-hidden bg-background">
      <div className="container mx-auto px-4 mb-8 text-center">
         <h2 className="text-2xl font-semibold tracking-tight">Technologies I Use</h2>
      </div>
      
      <div className="relative flex w-full overflow-hidden mask-gradient">
        {/* Gradient Masks are handled by class or separate divs if needed, 
            but for now let's focus on the layout. 
            Re-adding gradient overlays manually since mask-image might be complex to fallback.
        */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />

        <div className="flex min-w-full shrink-0 animate-scroll items-center py-4">
            {skills.map((skill, index) => (
                <div 
                   key={index}
                   className="mx-8 text-2xl font-bold text-muted-foreground/50 hover:text-foreground transition-colors cursor-default"
                >
                   {skill}
                </div>
            ))}
        </div>
        <div className="flex min-w-full shrink-0 animate-scroll items-center py-4">
            {skills.map((skill, index) => (
                <div 
                   key={index + "dup"}
                   className="mx-8 text-2xl font-bold text-muted-foreground/50 hover:text-foreground transition-colors cursor-default"
                >
                   {skill}
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
