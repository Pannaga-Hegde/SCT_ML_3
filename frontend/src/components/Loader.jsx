import React from 'react';
import { motion } from 'framer-motion';

export default function Loader({ message = "Analyzing image..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {/* Outer spinning ring */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="h-16 w-16 rounded-full border-4 border-slate-100 border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner pulsing circle */}
        <motion.div
          className="absolute h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-80"
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <motion.p
        className="mt-6 text-sm font-medium text-slate-600 tracking-wide"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {message}
      </motion.p>
    </div>
  );
}
