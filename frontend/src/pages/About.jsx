import React from 'react';
import { Cpu, Columns, Code, BarChart, Settings, Sliders } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Technical Specifications</h1>
        <p className="mt-3 text-slate-500">
          A deep dive into the dataset, preprocessing workflow, and SVM model characteristics.
        </p>
      </div>

      {/* Grid: Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Preprocessing card */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Settings size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Image Preprocessing Pipeline</h2>
          </div>
          
          <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex items-start">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold mr-3 mt-0.5">1</span>
              <div>
                <strong className="text-slate-800">Grayscale Conversion:</strong> Converts RGB values to a single channel. Reduces feature dimensions by 66% and focuses classification on luminance edges rather than color bias.
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold mr-3 mt-0.5">2</span>
              <div>
                <strong className="text-slate-800">Resizing:</strong> Downsamples all images to 64 × 64 pixels, establishing a uniform image grid size.
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold mr-3 mt-0.5">3</span>
              <div>
                <strong className="text-slate-800">Normalization:</strong> Maps intensity range [0, 255] to [0.0, 1.0] by dividing by 255.0 to secure floating-point precision stability.
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold mr-3 mt-0.5">4</span>
              <div>
                <strong className="text-slate-800">Flattening:</strong> Reshapes the 2D image matrix into a 1D feature vector of length 4,096.
              </div>
            </li>
          </ul>
        </div>

        {/* Feature Scaling Card */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Sliders size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Why Feature Scaling is Vital</h2>
          </div>
          
          <div className="space-y-4 text-sm text-slate-600">
            <p>
              Support Vector Machines (SVMs) calculate the **Euclidean distance** and dot products between various sample vectors to build the separating hyperplane. 
            </p>
            <p>
              If features are not scaled, pixels with larger variance will dominate the distance calculations. Using a <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">StandardScaler</code> transforms all 4,096 features to have zero mean and unit variance.
            </p>
            <p>
              This scaling guarantees that every pixel position contributes equally to finding the optimal boundary margins, promoting faster convergence and more robust boundary generalisation.
            </p>
          </div>
        </div>
      </div>

      {/* Section: Kernel Performance */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 space-y-6">
        <div className="flex items-center space-x-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <BarChart size={20} />
          </div>
          <h2 className="text-lg font-bold text-slate-800">SVM Kernel Comparison</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4 text-sm text-slate-600">
            <p>
              We trained two SVM kernels on our dataset: **Linear** and **RBF (Radial Basis Function)**, and compared their accuracy.
            </p>
            <p>
              The **RBF kernel** outperformed the Linear kernel because image datasets are naturally highly non-linear in their raw pixel representations. An RBF kernel uses the "kernel trick" to map the data points into an infinite-dimensional feature space where a clean separating hyperplane can be found.
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
              <div className="flex justify-between">
                <span>RBF Kernel Accuracy:</span>
                <span className="font-bold text-slate-800">58.00%</span>
              </div>
              <div className="flex justify-between">
                <span>Linear Kernel Accuracy:</span>
                <span className="font-bold text-slate-800">53.00%</span>
              </div>
            </div>
          </div>

          {/* Graphical comparison bar */}
          <div className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                <span>RBF Kernel (Selected)</span>
                <span>58.0%</span>
              </div>
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: '58%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                <span>Linear Kernel</span>
                <span>53.0%</span>
              </div>
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div className="bg-slate-400 h-full rounded-full" style={{ width: '53%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack section */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 space-y-6">
        <div className="flex items-center space-x-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            <Code size={20} />
          </div>
          <h2 className="text-lg font-bold text-slate-800">Technology Stack</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
          <div>
            <h3 className="font-bold text-slate-700 mb-3">Frontend Architecture</h3>
            <ul className="space-y-2 text-slate-600">
              <li>• <strong className="text-slate-700">React & Vite:</strong> For lightning-fast local development and high performance rendering.</li>
              <li>• <strong className="text-slate-700">Tailwind CSS:</strong> Modern utility-first CSS configurations for sleek design details.</li>
              <li>• <strong className="text-slate-700">Framer Motion:</strong> Responsive animated transitions and micro-interactions.</li>
              <li>• <strong className="text-slate-700">Axios:</strong> Promise-based HTTP requests mapping to the backend API.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-700 mb-3">Backend & ML Architecture</h3>
            <ul className="space-y-2 text-slate-600">
              <li>• <strong className="text-slate-700">Flask:</strong> Lightweight WSGI web application framework.</li>
              <li>• <strong className="text-slate-700">Joblib:</strong> Deserializing pre-trained SVM model weights, scaling parameters, and encoders.</li>
              <li>• <strong className="text-slate-700">OpenCV & NumPy:</strong> High-performance matrix image decoding, resizing, and normalization.</li>
              <li>• <strong className="text-slate-700">Scikit-learn:</strong> Mathematical model predictions and metric generations.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
