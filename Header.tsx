import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Bookmark, 
  PlusCircle, 
  User as UserIcon, 
  LogOut, 
  ShieldCheck, 
  Sun, 
  CloudSun, 
  TrendingUp, 
  Menu, 
  X,
  Clock,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNews } from '../context/NewsContext';
import { FINANCE_TICKERS } from '../data/initialArticles';

interface HeaderProps {
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onOpenBookmarks: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAuth,
  onOpenAdmin,
  onOpenBookmarks,
}) => {
  const { user, userProfile, logout, isAdmin, toggleAdminMode, loginWithGoogle } = useAuth();
  const { searchQuery, setSearchQuery, bookmarks, setSelectedCategory, setSelectedArticle } = useNews();
  
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [selectedCity, setSelectedCity] = useState<'hanoi' | 'hcm'>('hanoi');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  // Vietnamese formatted date clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
      const dayName = days[now.getDay()];
      const day = String(now.getDate()).padStart(2, '0');
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const year = now.getFullYear();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentDateTime(`${dayName}, ${day}/${month}/${year}, ${hours}:${minutes} (GMT+7)`);
    };

    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  // Finance ticker cycling
  useEffect(() => {
    const tickerTimer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % FINANCE_TICKERS.length);
    }, 4000);
    return () => clearInterval(tickerTimer);
  }, []);

  const handleLogoClick = () => {
    setSelectedArticle(null);
    setSelectedCategory('tat-ca');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTicker = FINANCE_TICKERS[tickerIndex];

  return (
    <header className="bg-white border-b-2 border-rose-600 text-slate-800 shadow-sm">
      {/* Top Utility Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between text-xs text-slate-500 border-b border-slate-100">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5 font-medium text-slate-600">
            <Clock className="w-3.5 h-3.5 text-rose-600" />
            {currentDateTime || 'Thứ năm, 20/08/2026 (GMT+7)'}
          </span>
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">
            <button 
              onClick={() => setSelectedCity('hanoi')}
              className={`px-2 py-0.5 rounded-full transition ${selectedCity === 'hanoi' ? 'bg-slate-100 font-bold text-slate-900' : 'hover:text-slate-800'}`}
            >
              Hà Nội 29°C
            </button>
            <span className="text-slate-300">•</span>
            <button 
              onClick={() => setSelectedCity('hcm')}
              className={`px-2 py-0.5 rounded-full transition ${selectedCity === 'hcm' ? 'bg-slate-100 font-bold text-slate-900' : 'hover:text-slate-800'}`}
            >
              TP HCM 32°C
            </button>
          </div>
        </div>

        {/* Live Finance Ticker Mini */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 text-xs">
            <TrendingUp className="w-3.5 h-3.5 text-rose-600" />
            <span className="font-bold text-slate-700">{currentTicker.symbol}:</span>
            <span className="font-medium text-slate-900">{currentTicker.value}</span>
            <span className={`font-bold ${currentTicker.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
              ({currentTicker.change})
            </span>
          </div>

          <button 
            onClick={toggleAdminMode}
            className={`text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 transition ${
              isAdmin 
                ? 'bg-rose-50 text-rose-700 border border-rose-200 font-bold' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
            title="Chuyển chế độ Admin"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
            <span>{isAdmin ? 'Admin Mode: Bật' : 'Chế độ Admin'}</span>
          </button>
        </div>
      </div>

      {/* Main Brand & Controls Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brand Logo & Slogan */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLogoClick}
              className="text-left group flex items-baseline gap-2.5"
              id="brand-logo-btn"
            >
              <span className="text-3xl sm:text-4xl font-black text-rose-600 tracking-tighter hover:opacity-95 transition">
                vnnobino
              </span>
              <span className="hidden lg:inline-block text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2.5 border-l border-slate-200">
                Báo điện tử đa phương tiện
              </span>
            </button>
          </div>

          {/* Mobile Right Action Icons */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenBookmarks}
              className="p-2 text-slate-600 hover:text-rose-600 relative"
              title="Tin đã lưu"
            >
              <Bookmark className="w-5 h-5" />
              {bookmarks.length > 0 && (
                <span className="absolute top-1 right-1 bg-rose-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm shadow-rose-200">
                  {bookmarks.length}
                </span>
              )}
            </button>
            <button
              onClick={user ? () => setShowUserMenu(!showUserMenu) : onOpenAuth}
              className="p-2 text-slate-700 hover:text-rose-600"
            >
              <UserIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar & Desktop User Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative flex-1 md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm tin tức, phim, nhạc..."
              className="w-full pl-10 pr-8 py-2 bg-slate-100 rounded-full text-sm border-none focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800 placeholder-slate-400 transition"
              id="search-news-input"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Bookmarks Drawer Trigger */}
          <button
            onClick={onOpenBookmarks}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-rose-500 hover:text-rose-600 text-sm font-semibold transition relative shadow-sm"
            id="bookmarks-header-btn"
          >
            <Bookmark className="w-4 h-4 text-rose-500" />
            <span className="hidden md:inline">Đã lưu</span>
            {bookmarks.length > 0 && (
              <span className="bg-rose-600 text-white text-xs px-2 py-0.5 rounded-full font-bold shadow-sm">
                {bookmarks.length}
              </span>
            )}
          </button>

          {/* Admin CMS Post Button */}
          {isAdmin && (
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 shadow-sm transition"
              id="admin-post-btn"
            >
              <PlusCircle className="w-4 h-4 text-rose-400" />
              <span className="hidden md:inline">Đăng bài</span>
            </button>
          )}

          {/* User Account / Login Button */}
          <div className="relative hidden md:block">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full border border-slate-200 hover:border-rose-300 bg-white hover:bg-slate-50 transition shadow-sm"
                  id="user-profile-btn"
                >
                  <img
                    src={userProfile?.photoURL || 'https://api.dicebear.com/7.x/initials/svg?seed=User'}
                    alt="Avatar"
                    className="w-7 h-7 rounded-full object-cover border border-rose-200"
                  />
                  <span className="text-sm font-bold text-slate-800 max-w-[120px] truncate">
                    {userProfile?.displayName || user.email?.split('@')[0]}
                  </span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="text-sm font-bold text-slate-900 truncate">{userProfile?.displayName}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      {isAdmin && (
                        <span className="inline-block mt-1.5 bg-rose-50 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-200">
                          Quản trị viên (Admin)
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onOpenBookmarks();
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 transition"
                    >
                      <Bookmark className="w-4 h-4 text-rose-500" />
                      <span>Tin đã lưu ({bookmarks.length})</span>
                    </button>

                    {isAdmin && (
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          onOpenAdmin();
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 transition"
                      >
                        <PlusCircle className="w-4 h-4 text-rose-600" />
                        <span>Quản lý & Đăng bài</span>
                      </button>
                    )}

                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          logout();
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={async () => {
                    try {
                      await loginWithGoogle();
                    } catch (e) {
                      onOpenAuth();
                    }
                  }}
                  className="flex items-center gap-2 bg-white border border-slate-300 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                  id="header-google-btn"
                >
                  <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-3.5 h-3.5" alt="Google" />
                  <span>Google</span>
                </button>

                <button
                  onClick={onOpenAuth}
                  className="bg-rose-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-md shadow-rose-200 hover:bg-rose-700 transition"
                  id="login-header-btn"
                >
                  Đăng ký / Đăng nhập
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
