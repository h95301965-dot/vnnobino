import React from 'react';
import { X, Bookmark, Trash2, ArrowRight, BookOpen } from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  onOpenAuth,
}) => {
  const { bookmarks, toggleBookmark, openArticleById, articles } = useNews();
  const { user } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-rose-600 text-white rounded-xl shadow-md shadow-rose-200">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-black text-base text-slate-900">
                Tin tức đã lưu ({bookmarks.length})
              </h3>
              <p className="text-xs text-slate-500">
                {user ? `Đồng bộ trên tài khoản ${user.email}` : 'Lưu tạm thời (Đăng nhập để đồng bộ)'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Not Logged In Banner */}
        {!user && bookmarks.length > 0 && (
          <div className="m-3.5 p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs flex items-center justify-between text-amber-900">
            <span>Đăng nhập để lưu tin vĩnh viễn trên mọi thiết bị</span>
            <button
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="font-bold text-rose-600 underline shrink-0 ml-2"
            >
              Đăng nhập
            </button>
          </div>
        )}

        {/* Bookmarks List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {bookmarks.length === 0 ? (
            <div className="text-center py-16 px-4">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="font-black text-slate-700 text-sm">Chưa có tin bài nào được lưu</h4>
              <p className="text-xs text-slate-500 mt-1.5 max-w-xs mx-auto leading-relaxed">
                Nhấn vào biểu tượng Bookmark bên dưới mỗi bài báo để lưu lại và đọc offline bất cứ khi nào bạn muốn.
              </p>
            </div>
          ) : (
            bookmarks.map((bm) => {
              const fullArticle = articles.find(a => a.id === bm.articleId);

              return (
                <div
                  key={bm.id || bm.articleId}
                  className="p-3.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl transition group flex gap-3.5 shadow-sm"
                >
                  <img
                    src={bm.articleImage || 'https://images.unsplash.com/photo-1545459720-aac8509eb02c'}
                    alt={bm.articleTitle}
                    className="w-20 h-16 rounded-xl object-cover shrink-0 bg-slate-200"
                  />
                  <div className="flex-1 flex flex-col justify-between overflow-hidden">
                    <div>
                      <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block mb-0.5">
                        {bm.articleCategory}
                      </span>
                      <h5
                        onClick={() => {
                          openArticleById(bm.articleId);
                          onClose();
                        }}
                        className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 hover:text-rose-600 cursor-pointer transition leading-snug"
                      >
                        {bm.articleTitle}
                      </h5>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                      <button
                        onClick={() => {
                          openArticleById(bm.articleId);
                          onClose();
                        }}
                        className="text-rose-600 font-bold hover:underline flex items-center gap-0.5"
                      >
                        <span>Đọc ngay</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      {fullArticle && (
                        <button
                          onClick={() => toggleBookmark(fullArticle)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          title="Xóa khỏi tin đã lưu"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
