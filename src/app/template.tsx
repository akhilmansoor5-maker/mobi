"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

let seen = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animate = seen && !reduce;

  useEffect(() => {
    seen = true;
  }, []);

  if (!animate) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
