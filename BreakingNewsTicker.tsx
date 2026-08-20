import React, { useState, useEffect } from 'react';
import { Flame, ChevronRight, ChevronLeft } from 'lucide-react';
import { useNews } from '../context/NewsContext';

export const BreakingNewsTicker: React.FC = () => {
  const { articles, openArticleById } = useNews();
  const breakingList = articles.filter(a => a.isBreaking || a.isFeatured || a.views > 20000).slice(0, 6);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (breakingList.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % breakingList.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [breakingList.length]);

  if (breakingList.length === 0) return null;

  const currentArticle = breakingList[currentIndex];

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % breakingList.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + breakingList.length) % breakingList.length);
  };

  return (
    <div className="bg-slate-100/90 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="inline-flex items-center gap-1 bg-rose-600 text-white font-bold px-3 py-0.5 rounded-full text-[11px] uppercase tracking-wider shrink-0 shadow-sm shadow-rose-200">
            <Flame className="w-3.5 h-3.5 fill-current" />
            Tin nóng
          </span>
          
          <button
            onClick={() => openArticleById(currentArticle.id)}
            className="text-left font-semibold text-slate-800 hover:text-rose-600 truncate transition max-w-xl sm:max-w-3xl"
            title={currentArticle.title}
          >
            {currentArticle.title}
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 text-slate-400">
          <button 
            onClick={handlePrev}
            className="p-1 hover:text-rose-600 hover:bg-slate-200 rounded-full transition"
            title="Tin trước"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-bold text-slate-500 min-w-[32px] text-center">
            {currentIndex + 1}/{breakingList.length}
          </span>
          <button 
            onClick={handleNext}
            className="p-1 hover:text-rose-600 hover:bg-slate-200 rounded-full transition"
            title="Tin sau"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
