"use client";

import { motion } from "framer-motion";
import InfinitePhotoGrid from "@/components/InfinitePhotoGrid";
import AnimatedBackground from "@/components/AnimatedBackground";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-8 pb-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-4">
            Gomitas Photo Album
          </h1>
          <span className="text-lg sm:text-xl text-slate-600">
            300 fototos de 3 años ❤️
          </span>
        </div>
      </motion.div>

      {/* Infinite Photo Grid */}
      <InfinitePhotoGrid />

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-500 text-sm">para mi gomita</p>
        </div>
      </motion.footer>
    </main>
  );
}
