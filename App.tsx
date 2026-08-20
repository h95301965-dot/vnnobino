import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { NewsProvider, useNews } from './context/NewsContext';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { BreakingNewsTicker } from './components/BreakingNewsTicker';
import { HeroSection } from './components/HeroSection';
import { EntertainmentHub } from './components/EntertainmentHub';
import { CategorySection } from './components/CategorySection';
import { ArticleDetail } from './components/ArticleDetail';
import { AuthModal } from './components/AuthModal';
import { AdminModal } from './components/AdminModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { Footer } from './components/Footer';
import { CATEGORIES } from './data/initialArticles';
import { Search, Filter, MessageSquare, Bookmark, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { CategoryId } from './types';

const MainContent: React.FC = () => {
  const { 
    articles, 
    loading, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery, 
    selectedArticle, 
    setSelectedArticle,
    openArticleById,
    isBookmarked,
    toggleBookmark
  } = useNews();

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);

  // Search Results filtering
  const searchFilteredArticles = searchQuery.trim()
    ? articles.filter((a) => {
        const q = searchQuery.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.tags?.some((t) => t.toLowerCase().includes(q))
        );
      })
    : [];

  // Category specific list
  const categoryArticles = selectedCategory !== 'tat-ca'
    ? articles.filter((a) => a.category === selectedCategory)
    : [];

  const currentCategoryInfo = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Header */}
      <Header
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
      />

      {/* Main Navbar */}
      <Navbar />

      {/* Main App Body */}
      <main className="flex-1">
        {selectedArticle ? (
          /* Article Detail View */
          <ArticleDetail
            article={selectedArticle}
            onBack={() => setSelectedArticle(null)}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        ) : searchQuery.trim() ? (
          /* Search Results View */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-200 gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                  <Search className="w-5 h-5 text-rose-600" />
                  Kết quả tìm kiếm cho: "{searchQuery}"
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Tìm thấy {searchFilteredArticles.length} bài viết phù hợp trong cơ sở dữ liệu
                </p>
              </div>

              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-rose-600 hover:underline font-bold self-start sm:self-auto"
              >
                Xóa tìm kiếm
              </button>
            </div>

            {searchFilteredArticles.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-700">Không tìm thấy bài viết nào</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Hãy thử tìm kiếm với các từ khóa khác như "cao tốc", "concert", "AI", "kinh doanh"...
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchFilteredArticles.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => openArticleById(art.id)}
                    className="bg-white border border-slate-200 hover:border-rose-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                        <img
                          src={art.imageUrl}
                          alt={art.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <div className="p-5">
                        <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
                          {art.category} {art.subCategory ? `• ${art.subCategory}` : ''}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-600 line-clamp-2 transition leading-snug mb-2">
                          {art.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                          {art.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <span>{art.author}</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                          {art.commentsCount || 0}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(art);
                          }}
                          className="hover:text-rose-600"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked(art.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : selectedCategory !== 'tat-ca' ? (
          /* Category Dedicated Page */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            {/* Category Banner */}
            <div className="pb-4 mb-6 border-b-2 border-slate-900 flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-rose-600">
                  {currentCategoryInfo?.name || selectedCategory}
                </h1>
                {currentCategoryInfo?.subCategories && (
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    {currentCategoryInfo.subCategories.map((sub) => (
                      <span
                        key={sub}
                        className="text-xs bg-white border border-slate-200 hover:border-rose-300 hover:text-rose-600 text-slate-700 px-3 py-1 rounded-full cursor-pointer transition font-medium shadow-sm"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <span className="text-xs text-slate-500 font-bold bg-slate-200/60 px-3 py-1 rounded-full">
                {categoryArticles.length} bài viết
              </span>
            </div>

            {/* Special Section if Category is Phim & Nhạc */}
            {selectedCategory === 'phim-nhac' && <EntertainmentHub />}

            {/* Category Articles Grid */}
            {categoryArticles.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-sm text-slate-500">Chưa có bài viết nào trong chuyên mục này.</p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryArticles.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => openArticleById(art.id)}
                    className="bg-white border border-slate-200 hover:border-rose-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                        <img
                          src={art.imageUrl}
                          alt={art.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <div className="p-5">
                        <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block mb-1">
                          {art.subCategory || currentCategoryInfo?.name}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-600 line-clamp-2 transition leading-snug mb-2">
                          {art.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                          {art.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <span>{art.author}</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                          {art.commentsCount || 0}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(art);
                          }}
                          className="hover:text-rose-600"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked(art.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Homepage Full VnExpress Stream */
          <div>
            <BreakingNewsTicker />
            <HeroSection />
            <EntertainmentHub />
            <CategorySection
              categoryId="thoi-su"
              title="Thời sự"
              subCategories={['Chính trị', 'Dân sinh', 'Giao thông', 'Đô thị']}
            />
            <CategorySection
              categoryId="kinh-doanh"
              title="Kinh doanh"
              subCategories={['Chứng khoán', 'Bất động sản', 'Doanh nghiệp']}
            />
            <CategorySection
              categoryId="cong-nghe"
              title="Công nghệ"
              subCategories={['AI', 'Thiết bị số', 'Xu hướng']}
            />
            <CategorySection
              categoryId="the-thao"
              title="Thể thao"
              subCategories={['Bóng đá Việt Nam', 'Ngoại hạng Anh', 'Tennis']}
            />
            <CategorySection
              categoryId="du-lich"
              title="Du lịch"
              subCategories={['Điểm đến', 'Ẩm thực', 'Dấu chân']}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onSelectCategory={(cat) => setSelectedCategory(cat)} />

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <NewsProvider>
        <MainContent />
      </NewsProvider>
    </AuthProvider>
  );
}
