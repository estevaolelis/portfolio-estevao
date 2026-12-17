"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

/** Vertical line that fills in as the list is read. */
export default function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.6"],
  });

  return (
    <div ref={ref} className="relative pl-8 md:pl-14">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px bg-border"
      >
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute inset-y-0 -left-px w-[3px] origin-top rounded-full bg-highlight"
        />
      </div>
      <ol className="space-y-20 md:space-y-28">{children}</ol>
    </div>
  );
}
