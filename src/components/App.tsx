"use client";
import {  motion } from "framer-motion";
export default function App() {
  return (
    <>
      {/* number :01  */}
      <motion.div
      className="mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-3xl font-bold">hello world</h1>
      </motion.div>
      {/* number :02  */}
      <motion.div
      className="mt-10"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <h1 className="text-3xl font-bold">hello motion</h1>
      </motion.div>
    </>
  );
}
