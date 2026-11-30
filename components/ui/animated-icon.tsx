"use client";

import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useRef } from "react";

import {
  type AnimateIconHandle,
  type IconBaseProps,
  type AnimatedIconProps,
} from "./animated-icons/types";

// Re-export types for backwards compatibility
export * from "./animated-icons/types";

export function AnimatedIcon({
  icon,
  size = 16,
  className,
  animateOnHover = true,
  loop = false,
  hoverDelay = 0,
  oncePerInteraction = false,
  parentSelector,
  style,
  ...props
}: AnimatedIconProps) {
  const IconComponent = icon as React.ElementType<IconBaseProps>;
  const iconRef = useRef<AnimateIconHandle>(null);
  const containerRef = useRef<HTMLSpanElement>(null);

  const hasAnimatedRef = useRef<boolean>(false);
  const hoverDelayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animationRunRef = useRef(0);

  const numericSize = typeof size === "number" ? size : parseInt(size, 10) || 16;

  // Plays original AnimateIcons animation (or solid spring bounce) exactly once per interaction,
  // and smoothly returns to normal state afterwards.
  const executeAnimation = useCallback(() => {
    if (oncePerInteraction && hasAnimatedRef.current) {
      return;
    }
    hasAnimatedRef.current = true;

    const run = ++animationRunRef.current;
    const animation = iconRef.current?.startAnimation?.();

    // Let each icon finish its own timeline instead of cutting longer icons short.
    animation?.then(() => {
      if (animationRunRef.current !== run) return;
      iconRef.current?.stopAnimation?.();
    });
  }, [oncePerInteraction]);

  const stopAnimation = useCallback(() => {
    if (hoverDelayTimerRef.current) {
      clearTimeout(hoverDelayTimerRef.current);
      hoverDelayTimerRef.current = null;
    }
    animationRunRef.current += 1;
    iconRef.current?.stopAnimation?.();
    // Interaction session ended on mouseleave, so reset hasAnimated
    hasAnimatedRef.current = false;
  }, []);

  // One interaction surface owns the icon, so moving between its text and glyph
  // never restarts or cancels the original animation.
  useEffect(() => {
    const span = containerRef.current;
    if (!span) return;

    const controlSelector = "button, a, [role='button'], [role='tab'], [role='menuitem'], [role='option'], [data-slot='button'], [data-slot='tab'], label";
    const surfaceSelector = "[data-animated-icon-target], [data-slot='card'], [data-card], .card, .group, [class*='group/']";
    const target = (parentSelector ? span.closest(parentSelector) : null)
      ?? span.closest(controlSelector)
      ?? span.parentElement?.closest(surfaceSelector)
      ?? span;
    let hovered = false;
    let focused = false;

    const enter = () => {
      if (!animateOnHover || (oncePerInteraction && hasAnimatedRef.current)) return;
      if (hoverDelayTimerRef.current) return;
      if (hoverDelay > 0) {
        hoverDelayTimerRef.current = setTimeout(() => {
          hoverDelayTimerRef.current = null;
          executeAnimation();
        }, hoverDelay);
      } else {
        executeAnimation();
      }
    };
    const leave = () => {
      if (!hovered && !focused) stopAnimation();
    };
    const mouseEnter = () => { hovered = true; enter(); };
    const mouseLeave = () => { hovered = false; leave(); };
    const focusIn = (event: Event) => {
      if (event instanceof FocusEvent && event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) return;
      focused = true;
      enter();
    };
    const focusOut = (event: Event) => {
      if (event instanceof FocusEvent && event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) return;
      focused = false;
      leave();
    };
    const click = () => {
      if (!animateOnHover) return;
      if (hoverDelayTimerRef.current) {
        clearTimeout(hoverDelayTimerRef.current);
        hoverDelayTimerRef.current = null;
      }
      if (!hasAnimatedRef.current) executeAnimation();
    };

    target.addEventListener("mouseenter", mouseEnter);
    target.addEventListener("mouseleave", mouseLeave);
    target.addEventListener("focusin", focusIn);
    target.addEventListener("focusout", focusOut);
    target.addEventListener("click", click);
    if (target.matches(":hover")) mouseEnter();
    if (target.contains(document.activeElement) && document.activeElement !== document.body) {
      focused = true;
      enter();
    }

    return () => {
      target.removeEventListener("mouseenter", mouseEnter);
      target.removeEventListener("mouseleave", mouseLeave);
      target.removeEventListener("focusin", focusIn);
      target.removeEventListener("focusout", focusOut);
      target.removeEventListener("click", click);
      if (hoverDelayTimerRef.current) clearTimeout(hoverDelayTimerRef.current);
      hoverDelayTimerRef.current = null;
      animationRunRef.current += 1;
      hasAnimatedRef.current = false;
    };
  }, [animateOnHover, hoverDelay, oncePerInteraction, executeAnimation, stopAnimation, parentSelector]);

  // Loop mode for continuous ambient motion if requested
  useEffect(() => {
    if (!loop) return;
    const interval = setInterval(() => {
      executeAnimation();
    }, 2800);
    return () => clearInterval(interval);
  }, [loop, executeAnimation]);

  return (
    <span
      ref={containerRef}
      data-slot="animated-icon"
      className={cn(
        "animated-icon-frame inline-flex items-center justify-center shrink-0 select-none",
        className
      )}
      style={{ "--animated-icon-size": `${numericSize}px`, ...style } as React.CSSProperties}
      {...props}
    >
      <IconComponent
        ref={iconRef}
        size={numericSize}
        isAnimated={animateOnHover}
        className="shrink-0"
      />
    </span>
  );
}
