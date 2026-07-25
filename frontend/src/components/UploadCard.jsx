import React, { useState } from 'react';
// Let's implement native HTML5 drag and drop to avoid bloating packages, which is extremely reliable and customisable!
// We can use standard input with ref and drag event handlers.
import { UploadCloud, Image as ImageIcon, X, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UploadCard({ onImageSelected, onAnalyze, isAnalyzing, selectedImage }) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = React.useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      validateAndProcessFile(file);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      validateAndProcessFile(file);
    }
  };

  const validateAndProcessFile = (file) => {
    // Check if it's an image
    if (!file.type.startsWith('image/')) {
      alert("Please upload an image file (PNG, JPG, JPEG, or WEBP)");
      return;
    }
    
    const previewUrl = URL.createObjectURL(file);
    onImageSelected({
      file: file,
      preview: previewUrl,
      name: file.name,
      size: (file.size / 1024).toFixed(1) + " KB"
    });
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onImageSelected(null);
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 transition-all hover:shadow-md">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Upload Image</h2>
        <p className="text-sm text-slate-500 mt-1">Select a image of a cat or dog to classify.</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        onChange={handleFileInputChange}
      />

      {!selectedImage ? (
        <motion.div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={handleButtonClick}
          whileHover={{ scale: 1.005 }}
          className={`relative group cursor-pointer flex flex-col items-center justify-center border-2 border-dashed rounded-2xl py-12 px-6 transition-all min-h-[220px] ${
            dragActive 
              ? 'border-primary bg-primary/5' 
              : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300'
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 group-hover:bg-primary/10 text-slate-500 group-hover:text-primary transition-colors">
            <UploadCloud size={24} />
          </div>
          <span className="mt-4 text-sm font-semibold text-slate-700">
            Drag & drop your image here
          </span>
          <span className="text-xs text-slate-400 mt-1">
            or click to browse files (max 16MB)
          </span>
          <div className="mt-4 flex items-center space-x-1.5 text-xs font-medium text-slate-400 bg-white border border-slate-150 py-1 px-3 rounded-full shadow-sm">
            <span>PNG</span>
            <span>•</span>
            <span>JPG</span>
            <span>•</span>
            <span>JPEG</span>
            <span>•</span>
            <span>WEBP</span>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {/* Preview panel */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-center max-h-[300px] min-h-[200px]">
            <img
              src={selectedImage.preview}
              alt="Preview"
              className="object-contain max-h-[300px] w-full"
            />
            {/* Clear button */}
            <button
              onClick={handleClear}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Image info */}
          <div className="flex items-center space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 border border-slate-100">
              <ImageIcon size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-700 truncate">{selectedImage.name}</p>
              <p className="text-xs text-slate-400">{selectedImage.size}</p>
            </div>
          </div>

          {/* Trigger button */}
          <motion.button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary py-3.5 px-4 text-sm font-semibold text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isAnalyzing ? (
              "Running classification..."
            ) : (
              <>
                <span>Classify Pet Image</span>
                <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </motion.button>
        </div>
      )}
    </div>
  );
}
