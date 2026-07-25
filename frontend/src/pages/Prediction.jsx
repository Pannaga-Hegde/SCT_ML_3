import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UploadCard from '../components/UploadCard';
import PredictionCard from '../components/PredictionCard';
import HistoryCard from '../components/HistoryCard';
import Loader from '../components/Loader';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

export default function Prediction() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [history, setHistory] = useState([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('petvision_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history from localStorage", e);
      }
    }
  }, []);

  const handleImageSelected = (imageObj) => {
    setSelectedImage(imageObj);
    // Clear previous prediction when a new image is loaded
    setPrediction(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage || !selectedImage.file) return;

    setIsAnalyzing(true);
    setPrediction(null);

    const formData = new FormData();
    formData.append('image', selectedImage.file);

    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      const result = response.data;
      setPrediction(result);

      // Add to history
      const historyItem = {
        id: Date.now().toString(),
        filename: selectedImage.name,
        imagePreview: selectedImage.preview, // Stored as object URL, valid during this session
        predicted_label: result.predicted_label,
        confidence: result.confidence,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const updatedHistory = [historyItem, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('petvision_history', JSON.stringify(updatedHistory.slice(0, 30))); // Store last 30 items

    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.error || 
        "Failed to communicate with Flask backend. Ensure the server is running."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClearHistory = () => {
    localStorage.removeItem('petvision_history');
    setHistory([]);
  };

  return (
    <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 min-h-screen">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-10%] h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-secondary/5 to-accent/5 blur-[80px] pointer-events-none" />

      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Pet Classifier
        </h1>
        <p className="mt-3 text-slate-500 text-sm sm:text-base">
          Drop an image of a cat or dog below. Our backend will preprocess the image into grayscale, resize it to 64x64, flatten it, scale it, and query the trained SVM classifier.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Upload panel */}
        <div className="lg:col-span-2 space-y-6">
          <UploadCard
            onImageSelected={handleImageSelected}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
            selectedImage={selectedImage}
          />

          {isAnalyzing && (
            <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
              <Loader message="Preprocessing features & evaluating RBF decision boundary..." />
            </div>
          )}

          {prediction && !isAnalyzing && (
            <PredictionCard prediction={prediction} />
          )}
        </div>

        {/* Right Column: History panel */}
        <div className="lg:col-span-1">
          <HistoryCard
            historyList={history}
            onClear={handleClearHistory}
          />
        </div>
      </div>
    </div>
  );
}
