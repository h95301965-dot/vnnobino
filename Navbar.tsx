import React, { useState } from 'react';
import { Home, Film, Music, Flame, Sparkles, ChevronDown } from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { CATEGORIES } from '../data/initialArticles';
import { CategoryId } from '../types';

export const Navbar: React.FC = () => {
  const { selectedCategory, setSelectedCategory, setSelectedArticle, setSearchQuery } = useNews();
  const [hoveredCategory, setHoveredCategory] = useState<CategoryId | null>(null);

  const handleSelectCategory = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setSelectedArticle(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Category Bar */}
        <div className="flex items-center overflow-x-auto no-scrollbar py-1 space-x-1 sm:space-x-3 text-sm font-bold">
          {/* Home Tab */}
          <button
            onClick={() => handleSelectCategory('tat-ca')}
            className={`px-3 py-2.5 flex items-center justify-center transition border-b-2 ${
              selectedCategory === 'tat-ca'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-600 hover:text-rose-500'
            }`}
            title="Trang chủ"
            id="nav-tab-home"
          >
            <span>Trang chủ</span>
          </button>

          {/* Dynamic Categories */}
          {CATEGORIES.filter(c => c.id !== 'tat-ca').map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const isSpecial = cat.id === 'phim-nhac';

            return (
              <div
                key={cat.id}
                className="relative group shrink-0"
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <button
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-2.5 sm:px-3 py-2.5 whitespace-nowrap transition flex items-center gap-1 border-b-2 ${
                    isSelected
                      ? 'border-rose-600 text-rose-600'
                      : isSpecial
                      ? 'border-transparent text-rose-500 hover:text-rose-600'
                      : 'border-transparent text-slate-600 hover:text-rose-500'
                  }`}
                  id={`nav-tab-${cat.id}`}
                >
                  {isSpecial && <Film className="w-3.5 h-3.5 text-rose-500" />}
                  <span>{cat.name}</span>
                  {cat.subCategories && cat.subCategories.length > 0 && (
                    <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-rose-500 hidden md:inline" />
                  )}
                </button>

                {/* Subcategories Dropdown */}
                {cat.subCategories && cat.subCategories.length > 0 && hoveredCategory === cat.id && (
                  <div className="absolute left-0 top-full hidden md:block bg-white shadow-xl border border-slate-200 py-2 min-w-[190px] z-50 rounded-2xl animate-in fade-in slide-in-from-top-1">
                    {cat.subCategories.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => handleSelectCategory(cat.id)}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
