"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

export const CustomCursor: React.FC = () => {
  const { cursorVariant, isPointerActive } = useCursor();
  const [isVisible, setIsVisible] = useState(false);

  // High performance direct motion values for instant tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-performance spring animation for the outer reticle (damping: 25, stiffness: 400)
  const springConfig = { damping: 25, stiffness: 400, mass: 0.15 };
  const reticleX = useSpring(mouseX, springConfig);
  const reticleY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  // Don't render on non-pointer/touch devices
  if (!isPointerActive && typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
    return null;
  }

  const isHighlighted = cursorVariant === "highlight";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* 32px Square Outer Reticle with 2px border-radius and Spring Follow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: reticleX,
          y: reticleY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="w-8 h-8 rounded-[2px] border relative flex items-center justify-center"
          animate={{
            scale: isHighlighted ? 1.5 : 1,
            borderColor: isHighlighted
              ? "rgba(191, 90, 242, 0.2)"
              : "rgba(191, 90, 242, 0.9)",
            backgroundColor: isHighlighted
              ? "rgba(191, 90, 242, 0.28)"
              : "rgba(191, 90, 242, 0)",
            backdropFilter: isHighlighted ? "blur(8px)" : "blur(0px)",
            boxShadow: isHighlighted
              ? "0 0 24px 8px rgba(191, 90, 242, 0.4), inset 0 0 12px 2px rgba(191, 90, 242, 0.3)"
              : "0 0 0px rgba(0,0,0,0)",
          }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 400,
          }}
        >
          {/* Decorative Corner Ticks for Technical Aesthetics */}
          <div
            className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#bf5af2] transition-opacity duration-200"
            style={{ opacity: isHighlighted ? 0.4 : 0.8 }}
          />
          <div
            className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#bf5af2] transition-opacity duration-200"
            style={{ opacity: isHighlighted ? 0.4 : 0.8 }}
          />
        </motion.div>
      </motion.div>

      {/* Sharp 1.5px Neon Violet (#bf5af2) Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="w-[1.5px] h-[1.5px] bg-[#bf5af2] rounded-full shadow-[0_0_4px_#bf5af2]"
          style={{
            minWidth: "1.5px",
            minHeight: "1.5px",
          }}
        />
      </motion.div>
    </div>
  );
};
