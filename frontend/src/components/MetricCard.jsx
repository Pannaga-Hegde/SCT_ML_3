import React from 'react';
import { motion } from 'framer-motion';

export default function MetricCard({ icon: Icon, title, value, description, colorClass = "text-primary bg-primary/10" }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-start space-x-4 transition-all hover:shadow-md"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${colorClass}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-extrabold text-slate-800 mt-1">{value}</p>
        {description && <p className="text-xs text-slate-500 mt-1.5">{description}</p>}
      </div>
    </motion.div>
  );
}
