"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/Button";
import React from "react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme, theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
       <Button variant="ghost" size="sm" className="w-9 px-0">
          <Sun className="h-[1.2rem] w-[1.2rem] opacity-50" />
       </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-9 px-0"
      onClick={() => {
        if (theme === "light") setTheme("dark");
        else if (theme === "dark") setTheme("system");
        else setTheme("light");
      }}
    >
      {/* Show icon based on RESOLVED theme, but indicate system status via title/aria */}
      <div className="relative">
         {resolvedTheme === "dark" ? (
            <Moon className={`h-[1.2rem] w-[1.2rem] transition-all ${theme === 'system' ? 'opacity-50' : ''}`} />
         ) : (
            <Sun className={`h-[1.2rem] w-[1.2rem] transition-all ${theme === 'system' ? 'opacity-50' : ''}`} />
         )}
         {theme === 'system' && (
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
         )}
      </div>
      <span className="sr-only">Toggle theme (Current: {theme})</span>
    </Button>
  );
}
