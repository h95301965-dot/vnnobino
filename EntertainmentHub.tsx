import React, { useState } from 'react';
import { Film, Music, Play, Pause, Disc, Star, Trophy, Sparkles, Volume2, ChevronRight } from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { INITIAL_MOVIE_BOXOFFICE, INITIAL_MUSIC_CHART } from '../data/initialArticles';
import { musicSynth } from '../utils/audioSynth';

export const EntertainmentHub: React.FC = () => {
  const { articles, openArticleById } = useNews();
  const [playingTrackIndex, setPlayingTrackIndex] = useState<number | null>(null);

  // Filter entertainment articles
  const entertainmentArticles = articles.filter(
    (a) => a.category === 'phim-nhac' || a.category === 'giai-tri'
  );

  const handleTogglePlay = (index: number, genre: string = 'pop') => {
    if (playingTrackIndex === index) {
      musicSynth.stop();
      setPlayingTrackIndex(null);
    } else {
      setPlayingTrackIndex(index);
      musicSynth.playTrackPreview(genre, () => {
        setPlayingTrackIndex(null);
      });
    }
  };

  return (
    <section className="py-10 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-800 gap-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-rose-600 to-rose-500 rounded-xl text-white shadow-lg shadow-rose-950/50">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2.5">
                Không gian Phim & Âm nhạc
                <span className="text-xs bg-rose-500/20 text-rose-300 font-bold px-2.5 py-0.5 rounded-full border border-rose-500/30">
                  Thực tế
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Bảng xếp hạng phòng vé, V-Pop Top Tracks & Đánh giá tác phẩm điện ảnh
              </p>
            </div>
          </div>
        </div>

        {/* 3 Blocks: Movie Articles (Left), Box Office (Center), Music Top Charts (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Featured Movie & Music Stories (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Điểm tin Điện ảnh & Nghệ thuật
            </h3>

            {entertainmentArticles.slice(0, 2).map((art) => (
              <div
                key={art.id}
                onClick={() => openArticleById(art.id)}
                className="group cursor-pointer bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-2xl overflow-hidden transition duration-300 flex flex-col sm:flex-row gap-4 p-4 shadow-sm"
              >
                <div className="sm:w-36 aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden shrink-0 bg-slate-900">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 mb-1 inline-block">
                      {art.subCategory || 'Phim & Nhạc'}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100 group-hover:text-rose-300 line-clamp-2 transition leading-snug mb-1">
                      {art.title}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                    <span className="text-slate-400 font-medium">{art.author}</span>
                    <span>{art.views.toLocaleString()} xem</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center: Movie Box Office (3.5 cols) */}
          <div className="lg:col-span-3 bg-slate-800/40 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Trophy className="w-4 h-4" />
                Box Office Việt Nam
              </h3>
              <span className="text-[10px] text-slate-400">Doanh thu</span>
            </div>

            <div className="space-y-2.5">
              {INITIAL_MOVIE_BOXOFFICE.map((movie) => (
                <div 
                  key={movie.rank}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black ${
                      movie.rank === 1 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {movie.rank}
                    </span>
                    <div>
                      <h5 className="text-xs font-bold text-slate-200 line-clamp-1 max-w-[120px]">
                        {movie.title}
                      </h5>
                      <span className="text-[10px] text-slate-400">ĐD: {movie.director}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-amber-400">{movie.revenue}</div>
                    <div className="text-[10px] text-emerald-400 flex items-center justify-end gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-current" /> {movie.rating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: V-Pop Top Tracks with Interactive Audio Synthesizer (3.5 cols) */}
          <div className="lg:col-span-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <Music className="w-4 h-4" />
                  Bảng xếp hạng V-Pop
                </h3>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Volume2 className="w-3 h-3 text-rose-400" /> Nghe thử
                </span>
              </div>

              <div className="space-y-2">
                {INITIAL_MUSIC_CHART.map((track, idx) => {
                  const isPlaying = playingTrackIndex === idx;

                  return (
                    <div
                      key={track.rank}
                      className={`flex items-center justify-between p-2.5 rounded-xl transition border ${
                        isPlaying 
                          ? 'bg-rose-950/50 border-rose-500/60 shadow-lg shadow-rose-950/50' 
                          : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <button
                          onClick={() => handleTogglePlay(idx, idx % 2 === 0 ? 'pop' : 'acoustic')}
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition ${
                            isPlaying
                              ? 'bg-rose-600 text-white animate-pulse'
                              : 'bg-slate-800 text-slate-300 hover:bg-rose-600 hover:text-white'
                          }`}
                          title={isPlaying ? 'Dừng phát' : 'Phát bản phối thử'}
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                        </button>

                        <div className="truncate">
                          <h5 className="text-xs font-bold text-slate-200 truncate max-w-[130px]">
                            {track.title}
                          </h5>
                          <p className="text-[10px] text-slate-400 truncate">
                            {track.artist}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[11px] font-semibold text-slate-300">{track.streams}</span>
                        <div className="text-[10px] text-emerald-400 font-bold">{track.change}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {playingTrackIndex !== null && (
              <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-rose-400 animate-pulse">
                <span className="flex items-center gap-1.5 font-medium">
                  <Disc className="w-3.5 h-3.5 animate-spin" />
                  Đang phát giai điệu mẫu (Web Audio)...
                </span>
                <button 
                  onClick={() => handleTogglePlay(playingTrackIndex)}
                  className="text-slate-400 hover:text-white underline text-[10px]"
                >
                  Tắt
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
