"use client";

import React, { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";

export interface SectionHeadingProps {
  title: string;
  action?: React.ReactNode;
  className?: string;
}

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/**
 * Editorial Scroll-Triggered Section Heading
 * Guaranteed high-contrast visibility with a smooth masked slide-up reveal.
 * Never leaves headings hidden or invisible.
 */
export default function SectionHeading({
  title,
  action,
  className = "",
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "0px 0px -40px 0px" });
  const prefersReducedMotion = useReducedMotion();
  const isClient = useIsClient();

  // In SSR, render immediately visible so crawlers & initial paint are never blank.
  // On client, if prefersReducedMotion or isInView is true, reveal cleanly.
  const isRevealed = !isClient || prefersReducedMotion || isInView;

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6 pb-4 sm:pb-6 border-b border-white/[0.08]">
        {/* Masked typography container */}
        <div className="overflow-hidden py-1">
          <motion.h2
            initial={false}
            animate={
              isRevealed
                ? { opacity: 1, y: 0 }
                : { opacity: 0.2, y: 32 }
            }
            transition={{
              duration: 0.75,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-sans font-bold text-offwhite tracking-[-0.035em] uppercase leading-[0.95] select-none text-left"
            style={{
              fontSize: "clamp(36px, 6.5vw, 88px)",
            }}
          >
            {title}
          </motion.h2>
        </div>

        {/* Secondary subtle action (if provided) */}
        {action && (
          <motion.div
            initial={false}
            animate={
              isRevealed
                ? { opacity: 1, y: 0 }
                : { opacity: 0.25, y: 12 }
            }
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="sm:pb-2 self-start sm:self-end"
          >
            {action}
          </motion.div>
        )}
      </div>
    </div>
  );
}
