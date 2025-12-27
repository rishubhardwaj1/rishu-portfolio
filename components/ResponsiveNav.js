"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { HiX } from "react-icons/hi";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function ResponsiveNav({ open, onClose, scrollTo }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-y-0 left-0 z-[999]
                     w-[280px]
                     bg-black/80 backdrop-blur-xl
                     border-r border-white/10
                     p-6"
        >
          <button onClick={onClose} className="mb-6 text-xl">
            <HiX />
          </button>

          <nav className="mt-8 space-y-3">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  scrollTo(s.id);
                  onClose();
                }}
                className="block w-full text-left px-4 py-2 rounded-lg
                           text-slate-200 hover:bg-white/10"
              >
                {s.label}
              </button>
            ))}
          </nav>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
