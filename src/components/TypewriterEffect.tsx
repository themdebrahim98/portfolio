"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

export interface TypewriterEffectProps {
  texts: string[];
  className?: string;
}

export function TypewriterEffect({ texts, className }: TypewriterEffectProps) {
  const [textIndex, setTextIndex] = useState(0);
  const baseText = texts[textIndex];
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) =>
    baseText.slice(0, latest)
  );

  useEffect(() => {
    const controls = animate(count, baseText.length, {
      type: "tween",
      duration: baseText.length * 0.05,
      ease: "easeInOut",
      onComplete: () => {
        setTimeout(() => {
          const deleteControls = animate(count, 0, {
            type: "tween",
            duration: baseText.length * 0.03,
            ease: "easeInOut",
            onComplete: () => {
              setTextIndex((prev) => (prev + 1) % texts.length);
            },
          });
          return () => deleteControls.stop();
        }, 2000); // Wait before deleting
      },
    });

    return () => controls.stop();
  }, [textIndex, baseText, count]);

  return (
    <span className={className}>
      <motion.span>{displayText}</motion.span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle"
      />
    </span>
  );
}
