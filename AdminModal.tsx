import React, { useState } from 'react';
import { X, Plus, Trash2, Edit3, Image, Check, AlertCircle, Sparkles, Film, Music, Newspaper } from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data/initialArticles';
import { Article, CategoryId } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_IMAGES = [
  { label: 'Giao thông & Đô thị', url: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Concert & Âm nhạc', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Rạp chiếu & Điện ảnh', url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Công nghệ & AI', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Kinh doanh & Chứng khoán', url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Bóng đá & Thể thao', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Danh lam Thắng cảnh', url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80' },
];

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose }) => {
  const { createArticle, articles, deleteArticle, setSelectedArticle } = useNews();
  const { user, userProfile } = useAuth();

  const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create');
  const [submitting, setSubmitting] = useState(false);
  const [successToast, setSuccessToast] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<CategoryId>('thoi-su');
  const [subCategory, setSubCategory] = useState('Dân sinh');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [imageCaption, setImageCaption] = useState('');
  const [author, setAuthor] = useState(userProfile?.displayName || 'Ban Biên Tập VNNOBINO');
  const [tagsInput, setTagsInput] = useState('Thời sự, Tin mới, Việt Nam');
  const [isBreaking, setIsBreaking] = useState(false);
  const [isHero, setIsHero] = useState(false);

  // Movie / Music extra data
  const [director, setDirector] = useState('');
  const [boxOffice, setBoxOffice] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) return;

    setSubmitting(true);
    try {
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const articlePayload: Omit<Article, 'id' | 'views' | 'likes' | 'commentsCount'> = {
        title: title.trim(),
        summary: summary.trim(),
        content: content.trim(),
        category,
        subCategory: subCategory.trim() || undefined,
        imageUrl: imageUrl.trim() || PRESET_IMAGES[0].url,
        imageCaption: imageCaption.trim() || undefined,
        author: author.trim() || 'Ban Biên Tập VNNOBINO',
        publishDate: new Date().toISOString(),
        isBreaking,
        isHero,
        isFeatured: true,
        tags,
      };

      if (category === 'phim-nhac') {
        if (director || boxOffice) {
          articlePayload.movieData = {
            director: director || 'Đang cập nhật',
            boxOffice: boxOffice || '100 Tỷ VNĐ',
            rating: 8.5,
            releaseYear: 2026,
          };
        }
        if (artist || album) {
          articlePayload.musicData = {
            artist: artist || 'Nghệ sĩ V-Pop',
            album: album || 'Single Mới',
            rank: 1,
            genre: 'V-Pop',
          };
        }
      }

      await createArticle(articlePayload);
      setSuccessToast('Đăng bài viết thành công lên cơ sở dữ liệu!');
      
      // Reset form
      setTitle('');
      setSummary('');
      setContent('');
      setImageCaption('');
      
      setTimeout(() => {
        setSuccessToast('');
        setActiveTab('manage');
      }, 1500);
    } catch (err) {
      console.error('Error posting article:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const selectedCategoryObj = CATEGORIES.find(c => c.id === category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-600 text-white rounded-xl shadow-md shadow-rose-200">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg text-slate-900">
                Bảng Quản Trị & Đăng Bài VNNOBINO
              </h3>
              <p className="text-xs text-slate-500">
                Xuất bản bài viết trực tiếp vào cơ sở dữ liệu Firestore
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

        {/* Tab switcher */}
        <div className="flex border-b border-slate-200 px-6 bg-white">
          <button
            onClick={() => setActiveTab('create')}
            className={`py-3.5 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition ${
              activeTab === 'create'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Plus className="w-4 h-4" />
            Đăng bài viết mới
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`py-3.5 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition ${
              activeTab === 'manage'
                ? 'border-rose-600 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            Quản lý bài đã đăng ({articles.length})
          </button>
        </div>

        {/* Success Alert */}
        {successToast && (
          <div className="m-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2 animate-in slide-in-from-top-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{successToast}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === 'create' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tiêu đề bài báo *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Nhập tiêu đề ấn tượng..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500"
                />
              </div>

              {/* Category & Subcategory */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Chuyên mục chính *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => {
                      const newCat = e.target.value as CategoryId;
                      setCategory(newCat);
                      const catFound = CATEGORIES.find(c => c.id === newCat);
                      if (catFound?.subCategories?.[0]) {
                        setSubCategory(catFound.subCategories[0]);
                      }
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  >
                    {CATEGORIES.filter(c => c.id !== 'tat-ca').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Chuyên mục con (Nhãn phụ)
                  </label>
                  <input
                    type="text"
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    placeholder="Ví dụ: V-Pop, Giao thông, AI..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Excerpt / Summary */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Đoạn trích dẫn (Sapo tóm tắt) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Tóm tắt ngắn gọn nội dung bài viết..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Main Content */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nội dung chi tiết (Các đoạn phân cách bằng 2 lần xuống dòng) *
                </label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Nội dung đầy đủ của bài viết..."
                  className="w-full p-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Image Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ảnh đại diện bài viết
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setImageUrl(img.url)}
                      className={`text-xs px-3 py-1.5 rounded-xl border transition ${
                        imageUrl === img.url
                          ? 'bg-rose-600 text-white border-rose-600 font-bold shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
                      }`}
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Hoặc dán URL ảnh trực tiếp..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Image Caption & Author */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Chú thích ảnh
                  </label>
                  <input
                    type="text"
                    value={imageCaption}
                    onChange={(e) => setImageCaption(e.target.value)}
                    placeholder="Mô tả cho ảnh đại diện..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tác giả / Bút danh
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Tên phóng viên..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Tags & Flags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tags (Cách nhau bằng dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="VNNOBINO, Tin tức, Sự kiện..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div className="flex items-center gap-6 pt-5">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isBreaking}
                      onChange={(e) => setIsBreaking(e.target.checked)}
                      className="rounded text-rose-600 focus:ring-rose-500"
                    />
                    <span>Tin nóng (Breaking News)</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isHero}
                      onChange={(e) => setIsHero(e.target.checked)}
                      className="rounded text-rose-600 focus:ring-rose-500"
                    />
                    <span>Đặt làm Tin tiêu điểm chính</span>
                  </label>
                </div>
              </div>

              {/* Extra fields if category is Phim & Nhạc */}
              {category === 'phim-nhac' && (
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-3">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Film className="w-4 h-4 text-amber-700" />
                    Thông tin Phim / Âm nhạc bổ sung
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Đạo diễn (nếu là phim)"
                      value={director}
                      onChange={(e) => setDirector(e.target.value)}
                      className="px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Doanh thu phòng vé (VD: 350 Tỷ VNĐ)"
                      value={boxOffice}
                      onChange={(e) => setBoxOffice(e.target.value)}
                      className="px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Nghệ sĩ / Ca sĩ (nếu là nhạc)"
                      value={artist}
                      onChange={(e) => setArtist(e.target.value)}
                      className="px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Tên Album / Single"
                      value={album}
                      onChange={(e) => setAlbum(e.target.value)}
                      className="px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {/* Submit button */}
              <div className="pt-3 border-t border-slate-200 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white font-bold text-sm rounded-xl shadow-md shadow-rose-200 transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{submitting ? 'Đang xuất bản...' : 'Xuất bản bài báo'}</span>
                </button>
              </div>
            </form>
          ) : (
            /* Manage Articles Tab */
            <div className="space-y-3">
              {articles.map((art) => (
                <div
                  key={art.id}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl transition"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      className="w-16 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="truncate">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {art.title}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {art.category} • {art.views.toLocaleString()} lượt xem • {art.commentsCount} bình luận
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setSelectedArticle(art);
                        onClose();
                      }}
                      className="px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 transition"
                    >
                      Xem bài
                    </button>
                    <button
                      onClick={() => deleteArticle(art.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition"
                      title="Xóa bài viết"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
