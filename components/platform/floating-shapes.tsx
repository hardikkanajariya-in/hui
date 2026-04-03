"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingShapesProps {
  count?: number;
  colors?: string[];
  blur?: number;
  speed?: number;
  className?: string;
}

export function FloatingShapes({
  count = 5,
  colors = [
    "bg-[var(--hui-primary)]/5",
    "bg-accent-component/5",
    "bg-accent-section/5",
    "bg-accent-page/5",
  ],
  blur = 80,
  speed = 20,
  className,
}: FloatingShapesProps) {
  const prefersReduced = useReducedMotion();
  const [shapes, setShapes] = useState<
    { id: number; size: number; x: number; y: number; color: string; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    setShapes(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        size: 100 + Math.random() * 200,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: colors[i % colors.length],
        delay: Math.random() * speed,
        duration: speed + Math.random() * speed,
      }))
    );
  }, [count, colors, speed]);

  if (shapes.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed inset-0 pointer-events-none overflow-hidden -z-10",
        className
      )}
      aria-hidden="true"
    >
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={cn("absolute rounded-full", shape.color)}
          style={{
            width: shape.size,
            height: shape.size,
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            filter: `blur(${blur}px)`,
          }}
          animate={
            prefersReduced
              ? {}
              : {
                  x: [0, 30, -20, 10, 0],
                  y: [0, -25, 15, -10, 0],
                }
          }
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
