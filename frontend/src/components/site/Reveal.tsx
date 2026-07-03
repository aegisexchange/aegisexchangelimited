import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, reduceIfNeeded } from "@/lib/motion";

export function Reveal({
  children,
  delay = 0,
  className = "",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion() ?? false;
  const variants = reduceIfNeeded(fadeUp, reduce);
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-60px" }}
      transition={{ delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}
