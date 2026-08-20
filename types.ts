export type CategoryId = 
  | 'tat-ca'
  | 'thoi-su'
  | 'the-gioi'
  | 'kinh-doanh'
  | 'bat-dong-san'
  | 'giai-tri'
  | 'phim-nhac'
  | 'cong-nghe'
  | 'the-thao'
  | 'du-lich'
  | 'suc-khoe'
  | 'goc-nhin';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  subCategories?: string[];
}

export interface MovieMetadata {
  director?: string;
  cast?: string;
  rating?: number;
  releaseYear?: number;
  boxOffice?: string;
  trailerUrl?: string;
}

export interface MusicMetadata {
  artist?: string;
  album?: string;
  duration?: string;
  rank?: number;
  genre?: string;
  toneType?: 'acoustic' | 'pop' | 'lofi' | 'electronic';
}

export interface Article {
  id: string;
  title: string;
  slug?: string;
  summary: string;
  content: string;
  category: CategoryId;
  subCategory?: string;
  imageUrl: string;
  imageCaption?: string;
  author: string;
  publishDate: string; // ISO date or formatted
  views: number;
  likes: number;
  commentsCount: number;
  isBreaking?: boolean;
  isHero?: boolean;
  isFeatured?: boolean;
  tags: string[];
  audioUrl?: string;
  mediaType?: 'standard' | 'video' | 'podcast' | 'gallery';
  movieData?: MovieMetadata;
  musicData?: MusicMetadata;
}

export interface Comment {
  id: string;
  articleId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userEmail?: string;
  content: string;
  createdAt: string;
  likes: number;
  likedBy?: string[];
  parentId?: string;
}

export interface Bookmark {
  id: string;
  articleId: string;
  userId: string;
  savedAt: string;
  articleTitle: string;
  articleCategory: string;
  articleImage: string;
  articleSummary: string;
  articleDate: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isAdmin?: boolean;
}

export interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  icon: string;
  humidity: number;
}

export interface FinanceTicker {
  symbol: string;
  value: string;
  change: string;
  isPositive: boolean;
}
