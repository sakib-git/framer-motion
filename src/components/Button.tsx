"use client";
import { motion } from "framer-motion";
export default function Button() {
  return (
    <>
      {/* number 1 */}
      <motion.button
        className="bg-black ml-20 mt-10 text-white px-4 py-1 rounded-2xl"
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 3, y: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 4 }}
      >
        get start
      </motion.button>

      {/* number 2 */}
      <motion.button
        className="bg-black ml-20 mt-10 text-white px-4 py-1 rounded-2xl"
        drag // drag korle dhore soran jai
        dragConstraints={{ right: 80, left: -80 , top: 80, bottom: 80}} // ami koto tuku sora jai sei hisab
        dragElastic={0.2}
      >
        Drag me
      </motion.button>
    </>
  );
}
