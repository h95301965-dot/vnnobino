import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Bookmark, 
  Heart, 
  Share2, 
  Printer, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Square,
  MessageSquare, 
  Send, 
  ThumbsUp, 
  Clock, 
  Tag, 
  Sparkles,
  Film,
  Music,
  Check,
  User as UserIcon,
  Trash2
} from 'lucide-react';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  doc, 
  updateDoc, 
  increment,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useNews } from '../context/NewsContext';
import { useAuth } from '../context/AuthContext';
import { Article, Comment } from '../types';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
  onOpenAuth: () => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({
  article,
  onBack,
  onOpenAuth,
}) => {
  const { isBookmarked, toggleBookmark, likeArticle, articles, openArticleById } = useNews();
  const { user, userProfile, isAdmin } = useAuth();

  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [copiedLink, setCopiedLink] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [hasLikedArticle, setHasLikedArticle] = useState(false);
  const [guestName, setGuestName] = useState('');

  // Text to Speech State
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Comments from Firestore
  useEffect(() => {
    const commentsRef = collection(db, 'comments');
    const q = query(
      commentsRef,
      where('articleId', '==', article.id),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Comment[] = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<Comment, 'id'>)
      }));
      setComments(list);
    }, (err) => {
      console.warn('Comments realtime subscription fallback:', err);
    });

    return () => unsubscribe();
  }, [article.id]);

  // Clean up speech synthesis when unmounting or switching articles
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [article.id]);

  // Handle Text-to-Speech (Vietnamese Voice)
  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt không hỗ trợ đọc bài viết tự động.');
      return;
    }

    if (isSpeaking) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
      return;
    }

    window.speechSynthesis.cancel();

    const fullTextToRead = `${article.title}. ${article.summary}. ${article.content}`;
    const utterance = new SpeechSynthesisUtterance(fullTextToRead);
    utterance.lang = 'vi-VN';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Try to find a Vietnamese voice if available
    const voices = window.speechSynthesis.getVoices();
    const vietnameseVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VI'));
    if (vietnameseVoice) {
      utterance.voice = vietnameseVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const handleLike = () => {
    if (hasLikedArticle) return;
    setHasLikedArticle(true);
    likeArticle(article.id);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Submit Comment to Firestore
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const authorName = user 
        ? (userProfile?.displayName || user.email?.split('@')[0] || 'Độc giả') 
        : (guestName.trim() || 'Độc giả ẩn danh');
      const authorAvatar = user 
        ? userProfile?.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authorName)}` 
        : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authorName)}`;

      const newCommentData = {
        articleId: article.id,
        userId: user ? user.uid : 'guest',
        userName: authorName,
        userAvatar: authorAvatar,
        userEmail: user?.email || '',
        content: commentText.trim(),
        createdAt: new Date().toISOString(),
        likes: 0,
        likedBy: []
      };

      await addDoc(collection(db, 'comments'), newCommentData);
      
      // Update comment count on article
      const artRef = doc(db, 'articles', article.id);
      await updateDoc(artRef, { commentsCount: increment(1) });

      setCommentText('');
    } catch (err) {
      console.error('Error adding comment:', err);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleLikeComment = async (commentId: string) => {
    try {
      const commentRef = doc(db, 'comments', commentId);
      await updateDoc(commentRef, { likes: increment(1) });
    } catch (err) {
      console.error('Error liking comment:', err);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'comments', commentId));
    } catch (err) {
      console.error('Error deleting comment:', err);
    }
  };

  const formatDateTime = (isoDate: string) => {
    try {
      const d = new Date(isoDate);
      const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
      const dayName = days[d.getDay()];
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const mins = String(d.getMinutes()).padStart(2, '0');
      return `${dayName}, ${day}/${month}/${year}, ${hours}:${mins} (GMT+7)`;
    } catch {
      return 'Vừa cập nhật';
    }
  };

  // Related articles in same category
  const relatedArticles = articles
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 4);

  const getFontSizeClass = () => {
    if (fontSize === 'sm') return 'text-sm sm:text-base leading-relaxed';
    if (fontSize === 'lg') return 'text-lg sm:text-xl leading-loose';
    return 'text-base sm:text-lg leading-relaxed';
  };

  return (
    <article className="py-8 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Navigation & Breadcrumb */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-rose-600 transition"
            id="back-to-news-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại trang tin</span>
          </button>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-black text-rose-600 uppercase tracking-widest text-[11px]">
              {article.category.toUpperCase()}
            </span>
            {article.subCategory && (
              <>
                <span className="text-slate-300">/</span>
                <span className="text-slate-600 font-semibold">{article.subCategory}</span>
              </>
            )}
          </div>
        </div>

        {/* Article Headline */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 leading-tight mb-4 tracking-tight">
          {article.title}
        </h1>

        {/* Meta Bar: Timestamp & Audio Reader */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-rose-600" />
            <span className="font-medium text-slate-600">{formatDateTime(article.publishDate)}</span>
          </div>

          {/* Voice Reader Tool */}
          <div className="flex items-center gap-2 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="font-bold text-slate-700 flex items-center gap-1 text-xs">
              <Volume2 className="w-3.5 h-3.5 text-rose-600" />
              Nghe đọc:
            </span>
            <button
              onClick={handleToggleSpeech}
              className="p-1 text-rose-600 hover:bg-slate-200 rounded-full transition"
              title={isSpeaking ? (isPaused ? 'Tiếp tục' : 'Tạm dừng') : 'Đọc bài viết'}
            >
              {isSpeaking && !isPaused ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            {isSpeaking && (
              <button
                onClick={handleStopSpeech}
                className="p-1 text-slate-500 hover:bg-slate-200 rounded-full transition"
                title="Dừng đọc"
              >
                <Square className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Floating Utility Controls (Font Size, Like, Bookmark, Share, Print) */}
        <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200 shadow-sm mb-6">
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-500 font-bold px-2">Cỡ chữ:</span>
            <button
              onClick={() => setFontSize('sm')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${fontSize === 'sm' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('base')}
              className={`px-2.5 py-1 text-sm font-bold rounded-lg transition ${fontSize === 'base' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize('lg')}
              className={`px-2.5 py-1 text-base font-bold rounded-lg transition ${fontSize === 'lg' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              A+
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Like button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                hasLikedArticle
                  ? 'bg-rose-50 border-rose-300 text-rose-600'
                  : 'border-slate-200 text-slate-700 hover:border-rose-400 hover:text-rose-600 bg-white shadow-sm'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${hasLikedArticle ? 'fill-current' : ''}`} />
              <span>{article.likes + (hasLikedArticle ? 1 : 0)}</span>
            </button>

            {/* Bookmark button */}
            <button
              onClick={() => toggleBookmark(article)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                isBookmarked(article.id)
                  ? 'bg-rose-600 border-rose-600 text-white shadow-md shadow-rose-200'
                  : 'border-slate-200 text-slate-700 hover:border-rose-600 hover:text-rose-600 bg-white shadow-sm'
              }`}
              id="article-bookmark-btn"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked(article.id) ? 'fill-current' : ''}`} />
              <span>{isBookmarked(article.id) ? 'Đã lưu' : 'Lưu tin'}</span>
            </button>

            {/* Share button */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:border-rose-300 shadow-sm transition relative"
              title="Chia sẻ link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              {copiedLink && (
                <span className="absolute -bottom-7 right-0 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap shadow-lg">
                  Đã copy link!
                </span>
              )}
            </button>

            {/* Print button */}
            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex p-2 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 shadow-sm transition"
              title="In bài viết"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Lead Excerpt */}
        <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed mb-6 pl-4 border-l-4 border-rose-600">
          {article.summary}
        </p>

        {/* Featured Image with Caption */}
        <div className="mb-6 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full max-h-[500px] object-cover"
          />
          {article.imageCaption && (
            <p className="p-3 bg-slate-100 text-xs sm:text-sm text-slate-600 italic text-center">
              {article.imageCaption}
            </p>
          )}
        </div>

        {/* Movie / Music Spec Box if present */}
        {article.movieData && (
          <div className="my-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-600 text-white rounded-xl">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-amber-950">Thông tin Tác phẩm Điện ảnh</h4>
                <p className="text-xs text-amber-800">
                  Đạo diễn: <strong>{article.movieData.director}</strong> • Doanh thu: <strong>{article.movieData.boxOffice}</strong>
                </p>
              </div>
            </div>
            <div className="text-xs font-bold bg-amber-200 text-amber-900 px-3.5 py-1 rounded-full">
              ★ {article.movieData.rating} / 10 Điểm
            </div>
          </div>
        )}

        {article.musicData && (
          <div className="my-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-600 text-white rounded-xl">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-950">Thông tin Bản quyền & Giai điệu</h4>
                <p className="text-xs text-emerald-800">
                  Nghệ sĩ: <strong>{article.musicData.artist}</strong> • Album: <strong>{article.musicData.album}</strong>
                </p>
              </div>
            </div>
            <div className="text-xs font-bold bg-emerald-200 text-emerald-900 px-3.5 py-1 rounded-full">
              BXH: Top #{article.musicData.rank}
            </div>
          </div>
        )}

        {/* Main Article Body (Multi-paragraphs) */}
        <div className={`prose max-w-none text-slate-800 space-y-4 mb-8 ${getFontSizeClass()}`}>
          {article.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Author Sign-off */}
        <div className="text-right font-bold text-slate-900 text-sm pb-6 border-b border-slate-200">
          {article.author}
        </div>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="py-4 border-b border-slate-200 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              Từ khóa:
            </span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 font-medium px-3 py-1 rounded-full transition cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Comments Section */}
        <section className="py-8 border-b border-slate-200" id="comments-section">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-rose-600" />
              Ý kiến bạn đọc ({comments.length})
            </h3>
            <span className="text-xs text-slate-400 font-medium">Được kiểm duyệt tự động</span>
          </div>

          {/* Comment Submission Form */}
          <form onSubmit={handleCommentSubmit} className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={userProfile?.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user ? user.displayName || 'U' : 'G'}`}
                alt="Avatar"
                className="w-8 h-8 rounded-full border border-slate-200 object-cover"
              />
              <div className="flex-1">
                {user ? (
                  <span className="text-xs font-bold text-slate-800">
                    Bình luận với tư cách: <strong className="text-rose-600">{userProfile?.displayName || user.email}</strong>
                  </span>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    <input
                      type="text"
                      placeholder="Tên của bạn (hoặc bấm Đăng nhập)"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="text-xs px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <button
                      type="button"
                      onClick={onOpenAuth}
                      className="text-xs text-rose-600 hover:underline font-bold"
                    >
                      Đăng nhập Google / Email
                    </button>
                  </div>
                )}
              </div>
            </div>

            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Chia sẻ quan điểm của bạn về bài viết này..."
              className="w-full p-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
              required
            />

            <div className="flex justify-end mt-3">
              <button
                type="submit"
                disabled={submittingComment || !commentText.trim()}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-md shadow-rose-200"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submittingComment ? 'Đang gửi...' : 'Gửi bình luận'}</span>
              </button>
            </div>
          </form>

          {/* Comment List */}
          <div className="space-y-3">
            {comments.length === 0 ? (
              <p className="text-center py-8 text-sm text-slate-400 italic">
                Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ cảm nghĩ!
              </p>
            ) : (
              comments.map((cmt) => (
                <div key={cmt.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={cmt.userAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cmt.userName)}`}
                        alt={cmt.userName}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <h5 className="text-xs font-bold text-slate-900">{cmt.userName}</h5>
                        <span className="text-[10px] text-slate-400 font-medium">{formatDateTime(cmt.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleLikeComment(cmt.id)}
                        className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 transition"
                        title="Thích bình luận"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{cmt.likes || 0}</span>
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => handleDeleteComment(cmt.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          title="Xóa bình luận (Admin)"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed pl-10">
                    {cmt.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Related Articles ("Tin cùng chuyên mục") */}
        {relatedArticles.length > 0 && (
          <section className="py-8">
            <h3 className="text-lg font-black text-slate-900 mb-4 pb-2 border-b border-slate-200">
              Tin cùng chuyên mục
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => openArticleById(rel.id)}
                  className="bg-white p-3 rounded-2xl border border-slate-100 hover:border-rose-200 hover:shadow-md transition group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] rounded-xl overflow-hidden mb-2.5 bg-slate-100">
                      <img
                        src={rel.imageUrl}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-rose-600 line-clamp-2 leading-snug transition mb-1">
                      {rel.title}
                    </h4>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium mt-2">{rel.author}</span>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </article>
  );
};
