"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <>
      <motion.div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-[60px] opacity-35 pointer-events-none z-0"
        style={{ background: "#f7bbd2" }}
        animate={{
          x: [0, 20, -15, 0],
          y: [0, -20, 15, 0],
          scale: [1, 1.05, 0.97, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />
      <motion.div
        className="absolute top-1/3 -right-16 w-64 h-64 rounded-full blur-[60px] opacity-35 pointer-events-none z-0"
        style={{ background: "#dbc8f0" }}
        animate={{
          x: [0, -20, 15, 0],
          y: [0, 20, -15, 0],
          scale: [1, 1.05, 0.97, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
          delay: 3,
        }}
      />
      <motion.div
        className="absolute -bottom-10 left-12 w-72 h-72 rounded-full blur-[60px] opacity-35 pointer-events-none z-0"
        style={{ background: "#fad4e0" }}
        animate={{
          x: [0, 15, -20, 0],
          y: [0, 15, -20, 0],
          scale: [1, 0.97, 1.05, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
          delay: 5,
        }}
      />
    </>
  );
}
