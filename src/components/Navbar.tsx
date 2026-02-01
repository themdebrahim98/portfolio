"use client";

import Link from "next/link";
import { Button } from "./Button";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const projectLinks = [
      { name: "Web Development", href: "#web-dev", description: "React, Next.js sites" },
      { name: "Mobile Apps", href: "#mobile", description: "React Native & iOS" },
      { name: "UI/UX Design", href: "#design", description: "Figma & Prototyping" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "experience", "projects", "contact"];
      const scrollPosition = window.scrollY + 100;

      // Check if we are at the top for Home
      if (scrollPosition < 300) {
        setActiveSection("home");
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    
    // Handle Home click separately if needed, or assume standard id usage
    if (href === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-6">
        <Link href="/" onClick={(e) => scrollToSection(e, "/")} className="mr-6 flex items-center space-x-2">
          {/* Logo Icon */}
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
            Portfolio.
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
             const isActive = activeSection === link.href.replace("#", "");
             return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors hover:text-foreground ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[11px] h-[2px] bg-primary animate-in fade-in zoom-in-50 duration-300" />
                  )}
                </Link>
             );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-2">
           <ThemeToggle />
           <a href="https://drive.google.com/file/d/18c_SXCE1v-7L8kLA0WDa094JwiIj-OZp/view?usp=sharing" target="_blank" rel="noopener noreferrer">
             <Button variant="ghost" size="sm">
               Resume
             </Button>
           </a>
           <Button size="sm" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
             Hire Me
           </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-foreground/60 hover:text-foreground focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-4">
             {navLinks.map((link) => (
               <Link 
                 key={link.name} 
                 href={link.href}
                 className="text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted/50 p-2 rounded-md"
                 onClick={(e) => {
                     setIsOpen(false);
                     scrollToSection(e, link.href);
                 }}
               >
                 {link.name}
               </Link>
             ))}
          </nav>
          <div className="flex flex-col space-y-2 pt-4 border-t border-border">
             <div className="flex justify-between items-center px-2">
                <span className="text-sm font-medium">Theme</span>
                <ThemeToggle />
             </div>
             <a href="https://drive.google.com/file/d/18c_SXCE1v-7L8kLA0WDa094JwiIj-OZp/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="ghost" className="w-full justify-start">Resume</Button>
             </a>
             <Button className="w-full" onClick={() => { setIsOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'}); }}>Hire Me</Button>
          </div>
        </div>
      )}
    </header>
  );
}
