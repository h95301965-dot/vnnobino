import React from 'react';
import { MessageSquare, Clock, TrendingUp, Sparkles, ChevronRight, Bookmark, Heart, User } from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';
import { Article } from '../types';

export const HeroSection: React.FC = () => {
  const { articles, openArticleById, isBookmarked, toggleBookmark, bookmarks } = useNews();
  const { user, userProfile } = useAuth();

  if (articles.length === 0) return null;

  // Filter out Hero and side stories
  const heroArticle = articles.find(a => a.isHero) || articles[0];
  const sideArticles = articles.filter(a => a.id !== heroArticle.id).slice(0, 3);
  const mostViewed = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
  const opinionArticle = articles.find(a => a.category === 'goc-nhin') || articles[articles.length - 1];

  const formatPublishTime = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const hours = String(date.getHours()).padStart(2, '0');
      const mins = String(date.getMinutes()).padStart(2, '0');
      return `${hours}:${mins}`;
    } catch {
      return 'Vừa xong';
    }
  };

  return (
    <section className="py-6 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Left Hero Column (7 Cols on desktop) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Hero Main Featured Card with Vibrant Overlay */}
            <div 
              className="relative group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-end min-h-[380px] sm:min-h-[420px]"
              onClick={() => openArticleById(heroArticle.id)}
            >
              {/* Background Image */}
              <img
                src={heroArticle.imageUrl}
                alt={heroArticle.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent z-10" />

              {/* Top Badges & Floating Bookmark */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <span className="bg-rose-600 text-white text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md shadow-rose-900/30">
                  Tiêu điểm
                </span>
                <span className="bg-slate-900/70 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full">
                  {heroArticle.subCategory || 'Tin nổi bật'}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleBookmark(heroArticle);
                }}
                className={`absolute top-4 right-4 z-20 p-2.5 backdrop-blur-md rounded-full transition-all shadow-xl ${
                  isBookmarked(heroArticle.id)
                    ? 'bg-rose-600 text-white'
                    : 'bg-white/30 text-white hover:bg-white hover:text-rose-600'
                }`}
                title={isBookmarked(heroArticle.id) ? 'Bỏ lưu tin' : 'Lưu tin'}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked(heroArticle.id) ? 'fill-current' : ''}`} />
              </button>

              {/* Headline & Excerpt Over Image */}
              <div className="relative z-20 p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2.5 leading-tight group-hover:text-rose-200 transition">
                  {heroArticle.title}
                </h2>
                <p className="text-slate-200 text-sm sm:text-base line-clamp-2 max-w-3xl leading-relaxed mb-3">
                  {heroArticle.summary}
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-300">
                  <span className="font-semibold text-rose-400">{heroArticle.author}</span>
                  <span>•</span>
                  <span>{formatPublishTime(heroArticle.publishDate)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {heroArticle.commentsCount || 0} bình luận
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-featured Cards Row under Hero */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sideArticles.slice(0, 2).map((art, idx) => (
                <div
                  key={art.id}
                  onClick={() => openArticleById(art.id)}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:border-rose-200 hover:shadow-md transition cursor-pointer flex gap-4 group"
                >
                  <div className="w-28 sm:w-32 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className={`font-bold text-[10px] uppercase tracking-widest mb-1 block ${
                        idx === 0 ? 'text-rose-500' : 'text-blue-500'
                      }`}>
                        {art.subCategory || (art.category === 'phim-nhac' ? 'Âm nhạc' : 'Thời sự')}
                      </span>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-rose-600 line-clamp-2 leading-snug transition mb-1">
                        {art.title}
                      </h4>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                      <span>{formatPublishTime(art.publishDate)} • {art.commentsCount || 0} bl</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(art);
                        }}
                        className={`hover:text-rose-500 transition ${isBookmarked(art.id) ? 'text-rose-600' : ''}`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked(art.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Sidebar Column (4 Cols on desktop) */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Góc nhìn (Opinion Card) with Warm Vibrant Tone */}
            {opinionArticle && (
              <div 
                onClick={() => openArticleById(opinionArticle.id)}
                className="bg-rose-50/60 border border-rose-200/80 rounded-2xl p-5 cursor-pointer hover:border-rose-300 hover:shadow-sm transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Góc nhìn
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    {opinionArticle.author}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-900 hover:text-rose-600 transition leading-snug mb-1.5">
                  {opinionArticle.title}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {opinionArticle.summary}
                </p>
              </div>
            )}

            {/* Trending & Most Viewed Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-rose-600" />
                  Đọc nhiều nhất
                </h4>
                <span className="text-[10px] text-rose-600 font-bold bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full uppercase">
                  Trending
                </span>
              </div>

              <div className="p-2 space-y-1">
                {mostViewed.map((art, idx) => (
                  <div
                    key={art.id}
                    onClick={() => openArticleById(art.id)}
                    className="p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer flex items-center gap-3.5 group"
                  >
                    <span className={`text-2xl font-black min-w-[28px] text-center transition ${
                      idx === 0 
                        ? 'text-rose-600' 
                        : idx === 1 
                        ? 'text-amber-500' 
                        : 'text-slate-300 group-hover:text-slate-500'
                    }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 group-hover:text-rose-600 line-clamp-2 leading-snug transition flex-1">
                      {art.title}
                    </p>
                  </div>
                ))}
              </div>

              {/* User bookmarks summary banner */}
              <div className="bg-rose-50 p-4 border-t border-rose-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-200 flex items-center justify-center text-rose-600 font-bold text-xs">
                    {userProfile?.displayName?.slice(0, 2).toUpperCase() || 'VN'}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-800">
                      {userProfile?.displayName || (user ? user.email?.split('@')[0] : 'Độc giả VNNOBINO')}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Đã lưu {bookmarks.length} tin yêu thích
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </aside>

        </div>
      </div>
    </section>
  );
};
