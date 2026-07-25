import React from 'react';
import { motion } from 'framer-motion';
import { Timer, Heart, Sparkles } from 'lucide-react';

export default function PredictionCard({ prediction }) {
  if (!prediction) return null;

  const { predicted_label, confidence, processing_time_ms } = prediction;
  const isDog = predicted_label.toLowerCase() === 'dog';
  
  // Custom styling based on prediction class
  const classColor = isDog ? 'from-indigo-500 to-primary' : 'from-sky-400 to-secondary';
  const bgLight = isDog ? 'bg-indigo-50 text-indigo-700' : 'bg-sky-50 text-sky-700';
  const accentBorder = isDog ? 'border-indigo-100' : 'border-sky-100';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`w-full bg-white rounded-3xl border ${accentBorder} shadow-sm p-6 sm:p-8 space-y-6 overflow-hidden relative`}
    >
      {/* Decorative gradient corner indicator */}
      <div className={`absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl ${classColor} opacity-5 rounded-bl-full`} />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Analysis Results</h2>
          <p className="text-sm text-slate-500 mt-1">SVM Classification output</p>
        </div>
        <div className={`inline-flex items-center space-x-1 py-1.5 px-3 rounded-full text-xs font-semibold ${bgLight} border border-current/10`}>
          <Sparkles size={12} />
          <span>ML Prediction</span>
        </div>
      </div>

      {/* Main output */}
      <div className="flex flex-col items-center justify-center py-6 bg-slate-50 rounded-2xl border border-slate-100">
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Identified Class</span>
          <h1 className={`text-4xl sm:text-5xl font-extrabold mt-1 bg-gradient-to-r ${classColor} bg-clip-text text-transparent`}>
            {predicted_label}
          </h1>
        </motion.div>
      </div>

      {/* Confidence Score */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="font-semibold text-slate-600">Model Confidence</span>
          <span className={`font-bold bg-gradient-to-r ${classColor} bg-clip-text text-transparent`}>
            {confidence}%
          </span>
        </div>
        {/* Progress Bar Container */}
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`h-full bg-gradient-to-r ${classColor} rounded-full`}
          />
        </div>
        <p className="text-xs text-slate-400">
          The certainty score is estimated via the distance of the feature representation to the SVM margin boundary.
        </p>
      </div>

      {/* Meta indicators */}
      <div className="grid grid-cols-2 gap-4 pt-2">
        {/* Processing Time */}
        <div className="flex items-center space-x-3 bg-slate-50/50 border border-slate-100 rounded-xl p-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-100 text-slate-500 shadow-sm">
            <Timer size={16} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Latency</p>
            <p className="text-sm font-semibold text-slate-700">{processing_time_ms} ms</p>
          </div>
        </div>

        {/* Fun pet fact / theme metric */}
        <div className="flex items-center space-x-3 bg-slate-50/50 border border-slate-100 rounded-xl p-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-100 text-slate-500 shadow-sm">
            <Heart size={16} className="text-rose-500" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Classification</p>
            <p className="text-sm font-semibold text-slate-700">{predicted_label === 'Dog' ? 'Canine' : 'Feline'}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
