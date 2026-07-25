import React from 'react';
import { Trash2, Calendar, Heart, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HistoryCard({ historyList, onClear }) {
  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Classification History</h2>
          <p className="text-sm text-slate-500 mt-1">Previous analyses stored locally</p>
        </div>
        {historyList && historyList.length > 0 && (
          <button
            onClick={onClear}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors py-1.5 px-3 rounded-lg hover:bg-rose-50"
          >
            <Trash2 size={14} />
            <span>Clear</span>
          </button>
        )}
      </div>

      {(!historyList || historyList.length === 0) ? (
        <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
          <Calendar size={32} className="text-slate-350" />
          <p className="text-sm font-semibold text-slate-700 mt-3">No history yet</p>
          <p className="text-xs text-slate-400 mt-1">Upload and classify an image to see it here.</p>
        </div>
      ) : (
        <div className="overflow-y-auto max-h-[360px] pr-1 space-y-3">
          <AnimatePresence initial={false}>
            {historyList.map((item, index) => {
              const isDog = item.predicted_label.toLowerCase() === 'dog';
              const badgeStyle = isDog ? 'bg-indigo-50 text-indigo-700' : 'bg-sky-50 text-sky-700';
              return (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center space-x-3.5 min-w-0">
                    <div className="h-12 w-12 rounded-xl bg-white border border-slate-100 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                      {item.imagePreview ? (
                        <img src={item.imagePreview} alt="Thumbnail" className="object-cover h-full w-full" />
                      ) : (
                        <Heart size={18} className="text-slate-300" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-700 truncate max-w-[120px] sm:max-w-[200px]">
                        {item.filename || "Uploaded Image"}
                      </p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                        {item.timestamp || "Just now"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-1">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${badgeStyle}`}>
                      {item.predicted_label}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {item.confidence}%
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
