import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Globe, Shield, Heart } from 'lucide-react';
import { CATEGORIES } from '../data/initialArticles';
import { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t-4 border-rose-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Category Slices in Footer */}
        <div className="pb-8 mb-8 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-xs">
          {CATEGORIES.filter(c => c.id !== 'tat-ca').map((cat) => (
            <div key={cat.id} className="space-y-1.5">
              <button
                onClick={() => onSelectCategory(cat.id)}
                className="font-bold text-slate-100 hover:text-rose-400 uppercase tracking-wider block text-left transition"
              >
                {cat.name}
              </button>
              {cat.subCategories?.slice(0, 3).map((sub) => (
                <span
                  key={sub}
                  onClick={() => onSelectCategory(cat.id)}
                  className="block text-slate-400 hover:text-slate-200 cursor-pointer truncate transition"
                >
                  {sub}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Brand & Editorial Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-rose-600 tracking-tight">
                VNNOBINO
              </span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2 border-l border-slate-700">
                Báo điện tử tiếng Việt
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Báo tiếng Việt nhiều người xem nhất. Cung cấp thông tin nhanh nhất, chính xác nhất về thời sự trong nước, quốc tế, kinh tế, công nghệ, giải trí, phim ảnh và âm nhạc thực tế.
            </p>
            <p className="text-xs text-slate-500">
              © 2026 VNNOBINO. Toàn bộ bản quyền thuộc VNNOBINO.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs text-slate-400">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">
              Thông tin Tòa soạn & Giấy phép
            </h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>Tòa nhà Báo chí VNNOBINO, Quận Cầu Giấy, TP Hà Nội & Quận 1, TP Hồ Chí Minh</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Đường dây nóng: <strong>0888 123 456</strong> (Hà Nội) | <strong>0888 654 321</strong> (TP HCM)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Tòa soạn: <strong>toasoan@vnnobino.vn</strong> | Quảng cáo: <strong>ads@vnnobino.vn</strong></span>
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">
                Ứng dụng di động & Trợ năng
              </h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Tối ưu hóa đọc báo mượt mà, hỗ trợ đọc tự động giọng tiếng Việt chuẩn và lưu bài ngoại tuyến.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition shadow-md shadow-slate-950/40"
              id="back-to-top-btn"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Về đầu trang</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <span>Điều khoản sử dụng • Chính sách bảo mật • Sơ đồ trang</span>
          <span className="flex items-center gap-1 font-medium">
            Thiết kế theo phong cách báo chí hiện đại Vibrant Palette
          </span>
        </div>

      </div>
    </footer>
  );
};
