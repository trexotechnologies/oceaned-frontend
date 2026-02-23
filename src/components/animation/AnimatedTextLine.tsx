"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface AnimatedTextLineProps {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
}

export default function AnimatedTextLine({
  text,
  delay = 0,
  duration = 1.2,
  className = "",
}: AnimatedTextLineProps) {
  const textRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!textRef.current) return;

    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        ease: "power3.out",
        delay,
      }
    );
  }, [delay, duration]);

  return (
    <span ref={textRef} className={className}>
      {text}
    </span>
  );
}
