"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "drag">("default");
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring settings for elegant physics lag
  const springConfig = { damping: 35, stiffness: 350, mass: 0.5 };
  const trailX = useSpring(cursorX, springConfig);
  const trailY = useSpring(cursorY, springConfig);
  
  useEffect(() => {
    // Disable custom cursor on mobile/touch interfaces
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    setIsVisible(true);
    document.body.classList.add("custom-cursor-active");
    
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const checkCursorType = (el: HTMLElement | null): "default" | "pointer" | "drag" => {
        if (!el) return "default";
        
        const cursorAttr = el.getAttribute("data-cursor");
        if (cursorAttr === "drag") return "drag";
        if (cursorAttr === "pointer") return "pointer";
        
        if (
          el.tagName === "A" ||
          el.tagName === "BUTTON" ||
          el.closest("a") ||
          el.closest("button") ||
          el.classList.contains("cursor-pointer")
        ) {
          return "pointer";
        }
        
        return checkCursorType(el.parentElement);
      };
      
      setCursorType(checkCursorType(target));
    };
    
    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#C8B195] rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C8B195] pointer-events-none z-[9998] flex items-center justify-center overflow-hidden text-[9px] tracking-[0.2em] font-serif uppercase text-[#111111]"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorType === "pointer" ? 56 : cursorType === "drag" ? 72 : 28,
          height: cursorType === "pointer" ? 56 : cursorType === "drag" ? 72 : 28,
          backgroundColor:
            cursorType === "pointer"
              ? "rgba(200, 177, 149, 0.15)"
              : cursorType === "drag"
              ? "rgba(17, 17, 17, 0.9)"
              : "rgba(250, 249, 246, 0)",
          borderColor: cursorType === "drag" ? "#FAF9F6" : "#C8B195",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
      >
        {cursorType === "drag" && (
          <span className="text-[#FAF9F6] text-[8px] pl-[2px] font-sans">DRAG</span>
        )}
      </motion.div>
    </>
  );
}
