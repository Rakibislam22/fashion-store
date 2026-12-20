"use client";

import { motion } from "framer-motion";

// Pill-style category filter chips
export default function CategoryFilter({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-10">
      {["All", ...categories].map((cat) => (
        <motion.button
          key={cat}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onChange(cat)}
          className={`px-5 py-2 text-sm font-sans border transition-colors ${
            active === cat
              ? "bg-primary text-primary-content border-primary"
              : "bg-base-100 text-base-content border-base-300 hover:border-primary"
          }`}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
}
