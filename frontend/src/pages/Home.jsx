import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, ShieldCheck, Zap, Sparkles, Image, ArrowRight } from 'lucide-react';
import MetricCard from '../components/MetricCard';

export default function Home() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-primary/10 to-secondary/15 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-secondary/10 to-accent/15 blur-[80px] pointer-events-none" />

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-1.5 py-1.5 px-3.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-6"
        >
          <Sparkles size={12} className="animate-pulse" />
          <span>Task 3 ML & Computer Vision Implementation</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl leading-[1.1]"
        >
          Identify Cats and Dogs with{' '}
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Computer Vision
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-500 max-w-xl leading-relaxed"
        >
          Upload images of pets and classify them using our pre-trained Support Vector Machine classifier. Clean, fast, and portfolio-ready.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link
            to="/prediction"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] group"
          >
            <span>Launch Platform</span>
            <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-white border border-slate-200 px-8 py-4 text-base font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-all hover:border-slate-350"
          >
            Read Specifications
          </Link>
        </motion.div>
      </div>

      {/* Metrics Section */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            icon={ShieldCheck}
            title="Model Architecture"
            value="SVM Classifier"
            description="Radial Basis Function (RBF) kernel selected as the optimal separator."
            colorClass="text-primary bg-primary/10"
          />
          <MetricCard
            icon={Zap}
            title="Classification Speed"
            value="~20 ms"
            description="Highly optimized raw pixel pipeline designed for low-latency scoring."
            colorClass="text-secondary bg-secondary/10"
          />
          <MetricCard
            icon={Image}
            title="Image Dimensions"
            value="64 × 64 px"
            description="Uniform dimensions utilizing grayscale values to build the feature vector."
            colorClass="text-accent bg-accent/10"
          />
        </div>
      </div>
    </div>
  );
}
