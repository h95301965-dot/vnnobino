import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc, 
  increment,
  query,
  orderBy,
  getDocs
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Article, Bookmark, CategoryId } from '../types';
import { INITIAL_ARTICLES } from '../data/initialArticles';
import { useAuth } from './AuthContext';

interface NewsContextType {
  articles: Article[];
  loading: boolean;
  selectedCategory: CategoryId;
  setSelectedCategory: (cat: CategoryId) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedArticle: Article | null;
  setSelectedArticle: (article: Article | null) => void;
  openArticleById: (id: string) => void;
  
  // Bookmarks
  bookmarks: Bookmark[];
  isBookmarked: (articleId: string) => boolean;
  toggleBookmark: (article: Article) => Promise<void>;
  
  // Admin Operations
  createArticle: (articleData: Omit<Article, 'id' | 'views' | 'likes' | 'commentsCount'>) => Promise<string>;
  updateArticle: (id: string, articleData: Partial<Article>) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  
  // Interactions
  likeArticle: (articleId: string) => Promise<void>;
  incrementArticleViews: (articleId: string) => Promise<void>;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const NewsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('tat-ca');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  // 1. Listen to articles collection in Firestore
  useEffect(() => {
    let unsubscribeFirestore: (() => void) | undefined;

    const setupArticles = async () => {
      try {
        const articlesRef = collection(db, 'articles');
        const q = query(articlesRef, orderBy('publishDate', 'desc'));

        unsubscribeFirestore = onSnapshot(q, async (snapshot) => {
          if (snapshot.empty) {
            // Seed Firestore with initial rich articles
            console.log('Seeding initial articles to Firestore...');
            for (const item of INITIAL_ARTICLES) {
              await setDoc(doc(db, 'articles', item.id), item);
            }
            setArticles(INITIAL_ARTICLES);
          } else {
            const fetched: Article[] = snapshot.docs.map((docSnap) => ({
              ...(docSnap.data() as Article),
              id: docSnap.id
            }));
            setArticles(fetched);
          }
          setLoading(false);
        }, (error) => {
          console.warn('Firestore subscription notice, fallback to initial local cache:', error);
          setArticles(INITIAL_ARTICLES);
          setLoading(false);
        });
      } catch (err) {
        console.error('Error connecting to Firestore articles:', err);
        setArticles(INITIAL_ARTICLES);
        setLoading(false);
      }
    };

    setupArticles();

    return () => {
      if (unsubscribeFirestore) unsubscribeFirestore();
    };
  }, []);

  // 2. Real-time bookmarks for current user
  useEffect(() => {
    if (!user) {
      // Load guest bookmarks from localStorage
      try {
        const localSaved = localStorage.getItem('vnnobino_guest_bookmarks');
        if (localSaved) {
          setBookmarks(JSON.parse(localSaved));
        } else {
          setBookmarks([]);
        }
      } catch {
        setBookmarks([]);
      }
      return;
    }

    // Authenticated user - listen to Firestore bookmarks
    const bookmarksRef = collection(db, 'users', user.uid, 'bookmarks');
    const unsubscribe = onSnapshot(bookmarksRef, (snapshot) => {
      const bMarks: Bookmark[] = snapshot.docs.map(docSnap => docSnap.data() as Bookmark);
      setBookmarks(bMarks);
    }, (err) => {
      console.warn('Bookmark sync fallback:', err);
    });

    return () => unsubscribe();
  }, [user]);

  const isBookmarked = (articleId: string) => {
    return bookmarks.some(b => b.articleId === articleId);
  };

  const toggleBookmark = async (article: Article) => {
    const existing = bookmarks.find(b => b.articleId === article.id);

    if (!user) {
      // Guest local fallback
      let updated: Bookmark[];
      if (existing) {
        updated = bookmarks.filter(b => b.articleId !== article.id);
      } else {
        const newBm: Bookmark = {
          id: `bm-${Date.now()}`,
          articleId: article.id,
          userId: 'guest',
          savedAt: new Date().toISOString(),
          articleTitle: article.title,
          articleCategory: article.category,
          articleImage: article.imageUrl,
          articleSummary: article.summary,
          articleDate: article.publishDate
        };
        updated = [newBm, ...bookmarks];
      }
      setBookmarks(updated);
      localStorage.setItem('vnnobino_guest_bookmarks', JSON.stringify(updated));
      return;
    }

    // Firestore user bookmark
    const bookmarkDocRef = doc(db, 'users', user.uid, 'bookmarks', article.id);
    if (existing) {
      await deleteDoc(bookmarkDocRef);
    } else {
      const newBm: Bookmark = {
        id: `bm-${user.uid}-${article.id}`,
        articleId: article.id,
        userId: user.uid,
        savedAt: new Date().toISOString(),
        articleTitle: article.title,
        articleCategory: article.category,
        articleImage: article.imageUrl,
        articleSummary: article.summary,
        articleDate: article.publishDate
      };
      await setDoc(bookmarkDocRef, newBm);
    }
  };

  const openArticleById = (id: string) => {
    const found = articles.find(a => a.id === id);
    if (found) {
      setSelectedArticle(found);
      incrementArticleViews(found.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const createArticle = async (articleData: Omit<Article, 'id' | 'views' | 'likes' | 'commentsCount'>) => {
    const id = `art-${Date.now()}`;
    const newArticle: Article = {
      ...articleData,
      id,
      views: 0,
      likes: 0,
      commentsCount: 0,
      publishDate: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'articles', id), newArticle);
    } catch (err) {
      console.warn('Firestore write fallback:', err);
      setArticles(prev => [newArticle, ...prev]);
    }
    return id;
  };

  const updateArticle = async (id: string, articleData: Partial<Article>) => {
    try {
      const artRef = doc(db, 'articles', id);
      await updateDoc(artRef, articleData);
    } catch (err) {
      console.warn('Firestore update fallback:', err);
      setArticles(prev => prev.map(a => a.id === id ? { ...a, ...articleData } : a));
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
    } catch (err) {
      console.warn('Firestore delete fallback:', err);
      setArticles(prev => prev.filter(a => a.id !== id));
    }
    if (selectedArticle?.id === id) {
      setSelectedArticle(null);
    }
  };

  const likeArticle = async (articleId: string) => {
    try {
      const artRef = doc(db, 'articles', articleId);
      await updateDoc(artRef, { likes: increment(1) });
    } catch {
      setArticles(prev => prev.map(a => a.id === articleId ? { ...a, likes: a.likes + 1 } : a));
    }
    if (selectedArticle?.id === articleId) {
      setSelectedArticle(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  const incrementArticleViews = async (articleId: string) => {
    try {
      const artRef = doc(db, 'articles', articleId);
      await updateDoc(artRef, { views: increment(1) });
    } catch {
      setArticles(prev => prev.map(a => a.id === articleId ? { ...a, views: a.views + 1 } : a));
    }
  };

  return (
    <NewsContext.Provider
      value={{
        articles,
        loading,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        selectedArticle,
        setSelectedArticle,
        openArticleById,
        bookmarks,
        isBookmarked,
        toggleBookmark,
        createArticle,
        updateArticle,
        deleteArticle,
        likeArticle,
        incrementArticleViews,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

export const useNews = () => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};
