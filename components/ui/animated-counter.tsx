"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}

function formatValue(value: number, prefix: string, suffix: string) {
  return `${prefix}${value.toLocaleString("en-US")}${suffix}`;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.5,
  delay = 0,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();
  const hasAnimated = useRef(false);
  const formattedValue = formatValue(value, prefix, suffix);

  useEffect(() => {
    const node = ref.current;
    if (!isInView || !node || hasAnimated.current) return;
    hasAnimated.current = true;

    if (shouldReduceMotion) {
      node.textContent = formattedValue;
      return;
    }

    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo deceleration for snappy, premium feel
      onUpdate: (latest) => {
        node.textContent = formatValue(Math.round(latest), prefix, suffix);
      },
      onComplete: () => {
        node.textContent = formattedValue;
      },
    });

    return () => {
      controls.stop();
      node.textContent = formattedValue;
    };
  }, [isInView, value, prefix, suffix, duration, delay, shouldReduceMotion, formattedValue]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={formattedValue}
    >
      {formattedValue}
    </span>
  );
}
