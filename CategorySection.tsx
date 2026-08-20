import React from 'react';
import { MessageSquare, ChevronRight, Bookmark } from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { Article, CategoryId } from '../types';

interface CategorySectionProps {
  categoryId: CategoryId;
  title: string;
  subCategories?: string[];
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  categoryId,
  title,
  subCategories,
}) => {
  const { articles, openArticleById, isBookmarked, toggleBookmark, setSelectedCategory } = useNews();

  const categoryArticles = articles.filter((a) => a.category === categoryId);

  if (categoryArticles.length === 0) return null;

  const leadArticle = categoryArticles[0];
  const sideArticles = categoryArticles.slice(1, 4);

  return (
    <section className="py-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Category Header with Vibrant Rose Accent */}
        <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-rose-600">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedCategory(categoryId)}
              className="text-xl sm:text-2xl font-black text-rose-600 tracking-tight hover:opacity-90 transition"
            >
              {title}
            </button>
            {subCategories && subCategories.length > 0 && (
              <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200 text-xs text-slate-600 font-medium">
                {subCategories.slice(0, 4).map((sub) => (
                  <span 
                    key={sub} 
                    onClick={() => setSelectedCategory(categoryId)}
                    className="hover:text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-full cursor-pointer transition font-medium text-slate-600"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setSelectedCategory(categoryId)}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full flex items-center gap-1 transition"
          >
            <span>Xem tất cả</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2-Column Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Lead Article (7 Cols) */}
          <div 
            onClick={() => openArticleById(leadArticle.id)}
            className="lg:col-span-7 bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-rose-200 hover:shadow-md transition group cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-slate-100">
                <img
                  src={leadArticle.imageUrl}
                  alt={leadArticle.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block mb-1.5">
                {leadArticle.subCategory || title}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-rose-600 transition leading-snug mb-2">
                {leadArticle.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                {leadArticle.summary}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
              <span className="font-semibold text-slate-700">{leadArticle.author}</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  {leadArticle.commentsCount || 0}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(leadArticle);
                  }}
                  className="hover:text-rose-600 transition"
                  title="Lưu tin"
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked(leadArticle.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Sub-articles List (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {sideArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => openArticleById(art.id)}
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-rose-200 hover:shadow-md transition flex gap-4 group cursor-pointer"
              >
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  className="w-28 h-22 sm:w-32 sm:h-24 object-cover rounded-xl shrink-0 group-hover:scale-105 transition duration-300 bg-slate-100"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider block mb-1">
                      {art.subCategory || title}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-rose-600 line-clamp-2 leading-snug transition mb-1">
                      {art.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {art.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                    <span>{art.author}</span>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-0.5">
                        <MessageSquare className="w-3 h-3" />
                        {art.commentsCount || 0}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(art);
                        }}
                        className="hover:text-rose-600 transition"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked(art.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
