"use client";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Features() {
  const features = ["fast", "power", "run", "fun"];
  return (
    <motion.ul
      className="ml-20 mt-20"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {features.map((feature) => (
        <motion.li variants={item} className="text-2xl" key={feature}>
          {feature}
        </motion.li>
      ))}
    </motion.ul>
  );
}
