import { Article, CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  { id: 'tat-ca', name: 'Trang chủ' },
  { 
    id: 'thoi-su', 
    name: 'Thời sự',
    subCategories: ['Chính trị', 'Dân sinh', 'Giao thông', 'Đô thị']
  },
  { 
    id: 'the-gioi', 
    name: 'Thế giới',
    subCategories: ['Tư liệu', 'Phân tích', 'Người Việt 5 châu']
  },
  { 
    id: 'kinh-doanh', 
    name: 'Kinh doanh',
    subCategories: ['Chứng khoán', 'Doanh nghiệp', 'Bất động sản', 'Vĩ mô']
  },
  { 
    id: 'phim-nhac', 
    name: 'Phim & Nhạc',
    subCategories: ['Phim chiếu rạp', 'V-Pop', 'Âm nhạc quốc tế', 'Hậu trường', 'Bảng xếp hạng']
  },
  { 
    id: 'giai-tri', 
    name: 'Giải trí',
    subCategories: ['Sao & Đời sống', 'Thời trang', 'Làm đẹp']
  },
  { 
    id: 'cong-nghe', 
    name: 'Công nghệ',
    subCategories: ['Trí tuệ nhân tạo (AI)', 'Thiết bị số', 'Xu hướng', 'Bảo mật']
  },
  { 
    id: 'the-thao', 
    name: 'Thể thao',
    subCategories: ['Bóng đá Việt Nam', 'Ngoại hạng Anh', 'Tennis', 'Marathon']
  },
  { 
    id: 'du-lich', 
    name: 'Du lịch',
    subCategories: ['Điểm đến', 'Ẩm thực', 'Dấu chân']
  },
  { 
    id: 'suc-khoe', 
    name: 'Sức khỏe',
    subCategories: ['Dinh dưỡng', 'Y học cổ truyền', 'Sống khỏe']
  },
  { 
    id: 'goc-nhin', 
    name: 'Góc nhìn',
    subCategories: ['Bình luận', 'Chuyên gia', 'Góc đọc']
  },
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-hero-1',
    title: 'Cao tốc Bắc - Nam đồng loạt tăng tốc, nhiều đoạn cán đích trước kế hoạch',
    summary: 'Bộ Giao thông Vận tải yêu cầu các nhà thầu huy động tối đa nhân lực, máy móc thi công 3 ca 4 kíp để thông xe kỹ thuật toàn tuyến trục giao thông huyết mạch quốc gia.',
    content: `Dự án đường bộ cao tốc Bắc - Nam phía Đông đang bước vào giai đoạn nước rút với khí thế thi công khẩn trương trên khắp các công trường từ miền Trung đến cực Nam Tổ quốc.

Theo báo cáo của Cục Quản lý đầu tư xây dựng (Bộ Giao thông Vận tải), hầu hết các gói thầu lớn đều đạt và vượt tiến độ từ 5% đến 12%. Việc tháo gỡ kịp thời các vướng mắc về nguồn vật liệu đắp nền đường, mỏ cát và công tác giải phóng mặt bằng của các địa phương đã tạo đòn bẩy lớn cho các nhà thầu thi công xuyên lễ, xuyên Tết.

"Chúng tôi đã bố trí hơn 3.000 kỹ sư và công nhân bám trụ công trường suốt 24/7. Từng mét thảm bê tông nhựa đều được kiểm soát chất lượng nghiêm ngặt bằng hệ thống cảm biến tự động," đại diện Ban Quản lý Dự án cho biết.

Dự kiến khi toàn bộ mạng lưới cao tốc này hoàn thành, thời gian di chuyển từ Hà Nội vào TP HCM bằng đường bộ sẽ rút ngắn đáng kể, đồng thời mở ra không gian phát triển kinh tế - xã hội to lớn cho hơn 30 tỉnh thành dọc hành lang ven biển.`,
    category: 'thoi-su',
    subCategory: 'Giao thông',
    imageUrl: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Công trường thi công cao tốc xuyên đêm với hệ thống đèn chiếu sáng công suất lớn.',
    author: 'Tuấn Anh - Hoàng Dũng',
    publishDate: '2026-08-20T07:15:00.000Z',
    views: 45210,
    likes: 1280,
    commentsCount: 94,
    isHero: true,
    isBreaking: true,
    isFeatured: true,
    tags: ['Cao tốc Bắc Nam', 'Bộ Giao thông', 'Hạ tầng giao thông', 'Kinh tế', 'Đột phá hạ tầng']
  },
  {
    id: 'art-music-1',
    title: 'Cơn sốt concert âm nhạc tại Việt Nam: Khi khán giả sẵn sàng chi hàng chục triệu đồng trải nghiệm',
    summary: 'Từ các đêm nhạc quy mô 40.000 khán giả của nghệ sĩ Việt đến các concert quốc tế, thị trường biểu diễn âm nhạc trong nước đang bước vào thời kỳ bùng nổ chưa từng có.',
    content: `Ngành công nghiệp biểu diễn âm nhạc tại Việt Nam đang chứng kiến sự chuyển mình ngoạn mục. Khán giả không chỉ dừng lại ở việc nghe nhạc trực tuyến mà sẵn sàng chi hàng triệu đồng cho những đêm diễn thực tế đạt tiêu chuẩn âm thanh, ánh sáng quốc tế.

Các chương trình như Anh Trai Say Hi, Anh Trai Vượt Ngàn Chông Gai, hay các live concert riêng của Sơn Tùng M-TP, Đen Vâu, Vũ và Hoàng Thùy Linh liên tục 'cháy vé' chỉ sau vài phút mở bán. Điều này khẳng định sức hút mãnh liệt từ nghệ thuật trình diễn đương đại và nhu cầu thưởng thức nghệ thuật văn minh của giới trẻ.

"Khán giả Việt ngày nay đòi hỏi rất cao về chất lượng âm thanh 3D, visual sân khấu và phong cách trình diễn live band thực thụ. Họ đến concert để cảm nhận năng lượng kết nối cộng đồng chứ không đơn thuần chỉ nghe ca khúc," nhạc sĩ Quốc Trung chia sẻ.

Các chuyên gia kinh tế văn hóa nhận định, nền công nghiệp âm nhạc nếu được quy hoạch bài bản với các sân vận động hiện đại và chính sách hỗ trợ du lịch âm nhạc (Music Tourism) sẽ đóng góp hàng trăm triệu USD mỗi năm cho kinh tế dịch vụ.`,
    category: 'phim-nhac',
    subCategory: 'V-Pop',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Biển ánh sáng lightstick lung linh tại đêm diễn âm nhạc quy tụ hơn 35.000 khán giả.',
    author: 'Minh Hằng - Ban Văn Hóa',
    publishDate: '2026-08-19T21:30:00.000Z',
    views: 38940,
    likes: 2450,
    commentsCount: 168,
    isFeatured: true,
    tags: ['Concert', 'V-Pop', 'Âm nhạc Việt Nam', 'Sân khấu', 'Showbiz', 'Trải nghiệm'],
    musicData: {
      artist: 'Nhiều nghệ sĩ V-Pop',
      album: 'V-Pop Live Resonance 2026',
      duration: '4:20',
      rank: 1,
      genre: 'Pop / Live Band',
      toneType: 'pop'
    }
  },
  {
    id: 'art-movie-1',
    title: 'Điện ảnh Việt vượt mốc doanh thu nghìn tỷ: Cuộc đua chất lượng kịch bản và kỹ xảo điện ảnh',
    summary: 'Sự bứt phá của các tác phẩm điện ảnh nội địa khai thác đề tài gia đình, lịch sử và trinh thám tạo nên kỳ tích phòng vé, thu hút hàng triệu lượt khán giả tới rạp.',
    content: `Năm nay chứng kiến bước nhảy vọt chưa từng có của điện ảnh Việt Nam khi liên tiếp các tác phẩm điện ảnh cán mốc hàng trăm tỷ đồng doanh thu chỉ sau 2 tuần công chiếu.

Khán giả ngày càng khó tính hơn trong việc lựa chọn phim ra rạp. Những tác phẩm thành công lớn đều có điểm chung: kịch bản chặt chẽ, diễn xuất chạm đến cảm xúc sâu sắc và sự đầu tư tỉ mỉ vào khâu bối cảnh, âm thanh vòm Dolby Atmos.

"Điện ảnh không có công thức cố định, nhưng sự chân thành trong cách kể chuyện và tôn trọng cảm xúc khán giả luôn là chìa khóa vàng," một đạo diễn kỳ cựu chia sẻ tại buổi tọa đàm Điện ảnh Việt Nam thời kỳ mới.

Cùng với sự gia tăng các cụm rạp tiêu chuẩn IMAX Laser trên toàn quốc, doanh thu phòng vé nội địa dự kiến sẽ tiếp tục thiết lập kỷ lục mới trong mùa phim cuối năm.`,
    category: 'phim-nhac',
    subCategory: 'Phim chiếu rạp',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Khán giả lấp kín rạp chiếu phim trong những ngày cuối tuần.',
    author: 'Ngọc Lan',
    publishDate: '2026-08-19T18:40:00.000Z',
    views: 29500,
    likes: 1120,
    commentsCount: 82,
    isFeatured: true,
    tags: ['Điện ảnh Việt', 'Phim chiếu rạp', 'Doanh thu phòng vé', 'Phim Việt Nam', 'Rạp chiếu'],
    movieData: {
      director: 'Đạo diễn tiêu biểu',
      cast: 'Dàn diễn viên thực lực điện ảnh Việt',
      rating: 8.8,
      releaseYear: 2026,
      boxOffice: '480 Tỷ VNĐ',
      trailerUrl: 'https://www.youtube.com'
    }
  },
  {
    id: 'art-tech-1',
    title: 'Mô hình AI đa ngôn ngữ do kỹ sư Việt phát triển đạt độ chính xác tương đương các giải pháp hàng đầu',
    summary: 'Nhóm nghiên cứu công nghệ tại Hà Nội ra mắt mô hình ngôn ngữ lớn tối ưu hóa riêng cho ngữ cảnh tiếng Việt và các phương ngữ địa phương.',
    content: `Một bước tiến lớn vừa được ghi nhận trong cộng đồng công nghệ Việt Nam khi mô hình Trí tuệ nhân tạo (AI) chuyên sâu về văn bản và dữ liệu pháp lý tiếng Việt được công bố với hiệu năng vượt trội.

Khác với các mô hình toàn cầu đôi khi gặp khó khăn với từ ngữ đa nghĩa, thành ngữ dân gian hoặc văn phong hành chính, mô hình này được huấn luyện trên tập dữ liệu được chuẩn hóa kỹ lưỡng hơn 100 tỷ token tiếng Việt.

"Mục tiêu của chúng tôi là mang lại công cụ AI hỗ trợ đắc lực cho y tế, giáo dục và doanh nghiệp Việt Nam với chi phí vận hành chỉ bằng một phần ba so với máy chủ quốc tế," TS. Trần Văn Nam, trưởng nhóm nghiên cứu cho biết.

Các chuyên gia đánh giá đây là nền tảng quan trọng giúp Việt Nam tự chủ về công nghệ lõi và bảo vệ an toàn dữ liệu số trong kỷ nguyên số hóa toàn diện.`,
    category: 'cong-nghe',
    subCategory: 'Trí tuệ nhân tạo (AI)',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Mô phỏng mạng nơ-ron AI xử lý ngôn ngữ tự nhiên.',
    author: 'Huy Phong',
    publishDate: '2026-08-20T03:10:00.000Z',
    views: 31200,
    likes: 1890,
    commentsCount: 105,
    tags: ['Trí tuệ nhân tạo', 'AI Việt Nam', 'Công nghệ', 'Khởi nghiệp công nghệ', 'GenAI']
  },
  {
    id: 'art-biz-1',
    title: 'VN-Index vượt mốc quan trọng, dòng tiền thanh khoản lập kỷ lục mới',
    summary: 'Khối ngoại quay lại mua ròng mạnh mẽ ở nhóm cổ phiếu công nghệ, ngân hàng và bán lẻ giúp chỉ số chứng khoán tăng điểm ấn tượng.',
    content: `Thị trường chứng khoán Việt Nam ghi nhận phiên giao dịch bùng nổ với thanh khoản toàn thị trường vượt 32.000 tỷ đồng, sắc xanh bao phủ hầu khắp các nhóm ngành dẫn dắt.

Tâm lý nhà đầu tư được củng cố vững chắc nhờ kết quả kinh doanh khả quan của các doanh nghiệp niêm yết trong quý gần nhất và triển vọng nâng hạng thị trường từ cận biên lên mới nổi (Emerging Market).

Theo ghi nhận từ các công ty chứng khoán, dòng tiền cá nhân trong nước tiếp tục đổ mạnh vào thị trường trong bối cảnh mặt bằng lãi suất tiền gửi duy trì ở mức hấp dẫn vừa phải, kích thích xu hướng đầu tư sinh lời bền vững.`,
    category: 'kinh-doanh',
    subCategory: 'Chứng khoán',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Bảng điện tử thị trường chứng khoán tràn ngập sắc xanh.',
    author: 'Quỳnh Trang',
    publishDate: '2026-08-20T04:20:00.000Z',
    views: 24300,
    likes: 870,
    commentsCount: 45,
    tags: ['VN-Index', 'Chứng khoán', 'Kinh doanh', 'Đầu tư', 'Thị trường tài chính']
  },
  {
    id: 'art-world-1',
    title: 'Hội nghị thượng đỉnh năng lượng sạch đạt thỏa thuận giảm phát thải lịch sử',
    summary: 'Hơn 120 quốc gia cam kết tăng gấp ba công suất năng lượng tái tạo vào năm 2030, mở ra làn sóng đầu tư năng lượng mặt trời và điện gió ngoài khơi.',
    content: `Tại phiên bế mạc Hội nghị Thượng đỉnh Năng lượng Xanh, đại diện các nền kinh tế lớn đã chính thức thông qua tuyên bố chung về chuyển đổi năng lượng công bằng.

Thỏa thuận này đặt trọng tâm vào việc tài trợ công nghệ lưu trữ năng lượng pin thể rắn, phát triển mạng lưới điện thông minh xuyên biên giới và hỗ trợ các quốc gia đang phát triển tiếp cận nguồn vốn ưu đãi.

"Đây là thời khắc bước ngoặt để nhân loại hành động cụ thể trước biến đổi khí hậu toàn cầu," Tổng thư ký phát biểu trước đại biểu các nước.`,
    category: 'the-gioi',
    subCategory: 'Phân tích',
    imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Hệ thống tuabin điện gió trên bờ biển tạo nguồn năng lượng tái tạo sạch.',
    author: 'Đức Minh',
    publishDate: '2026-08-19T14:15:00.000Z',
    views: 18700,
    likes: 640,
    commentsCount: 38,
    tags: ['Năng lượng sạch', 'Khí hậu', 'Thế giới', 'Năng lượng tái tạo']
  },
  {
    id: 'art-sports-1',
    title: 'Đội tuyển bóng đá Việt Nam trẻ hóa đội hình, quyết tâm tạo dấu ấn tại đấu trường châu lục',
    summary: 'Ban huấn luyện công bố danh sách tập trung với sự xuất hiện của nhiều nhân tố trẻ nổi bật tại giải V-League cùng lối chơi kiểm soát bóng hiện đại.',
    content: `Đội tuyển quốc gia Việt Nam đã chính thức hội quân tại Trung tâm Đào tạo Bóng đá Trẻ để chuẩn bị cho chiến dịch vòng loại giải vô địch châu Á.

Huấn luyện viên trưởng nhấn mạnh triết lý bóng đá tốc độ, pressing tầm cao và chuyển đổi trạng thái nhanh. "Chúng tôi xây dựng một tập thể đoàn kết, khao khát cống hiến và không ngần ngại thử thách trước bất kỳ đối thủ mạnh nào," ông chia sẻ trong buổi họp báo ra mắt.

Người hâm mộ cả nước đang đặt nhiều kỳ vọng vào lứa cầu thủ trẻ tài năng vừa tỏa sáng tại các giải đấu khu vực.`,
    category: 'the-thao',
    subCategory: 'Bóng đá Việt Nam',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Các cầu thủ tích cực tập luyện chiến thuật trên sân.',
    author: 'Văn Hải',
    publishDate: '2026-08-20T02:00:00.000Z',
    views: 27800,
    likes: 1950,
    commentsCount: 120,
    tags: ['Bóng đá Việt Nam', 'Đội tuyển quốc gia', 'V-League', 'Thể thao', 'Bóng đá']
  },
  {
    id: 'art-travel-1',
    title: 'Vịnh Hạ Long và Tràng An lọt top những kỳ quan thiên nhiên đáng trải nghiệm nhất thế giới',
    summary: 'Tạp chí du lịch danh tiếng bình chọn các di sản Việt Nam là điểm đến không thể bỏ qua nhờ cảnh sắc kỳ vĩ và dịch vụ du thuyền sang trọng.',
    content: `Cảnh quan ngoạn mục của hàng ngàn đảo đá vôi nhô lên giữa làn nước ngọc bích của Vịnh Hạ Long cùng hệ thống hang động huyền ảo tại Quần thể Danh thắng Tràng An (Ninh Bình) tiếp tục chinh phục du khách quốc tế.

Các chuyên gia du lịch quốc tế đánh giá cao những nỗ lực bảo tồn môi trường sinh thái song hành cùng việc nâng cấp trải nghiệm dịch vụ nghỉ dưỡng cao cấp, ẩm thực bản địa tinh tế.

Du khách đến đây có thể chèo thuyền kayak khám phá các vịnh kín, ngắm hoàng hôn trên boong tàu hay thưởng thức bữa tối lãng mạn giữa lòng hang động tự nhiên.`,
    category: 'du-lich',
    subCategory: 'Điểm đến',
    imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Vẻ đẹp kỳ vĩ của vịnh biển non nước hữu tình.',
    author: 'Thanh Vân',
    publishDate: '2026-08-19T10:00:00.000Z',
    views: 22100,
    likes: 1420,
    commentsCount: 56,
    tags: ['Vịnh Hạ Long', 'Tràng An', 'Du lịch Việt Nam', 'Kỳ quan', 'Nghỉ dưỡng']
  },
  {
    id: 'art-music-2',
    title: 'Sơn Tùng M-TP phát hành bản phối mới mang âm hưởng dân gian đương đại',
    summary: 'Ca khúc kết hợp nhạc cụ truyền thống như đàn tranh, sáo trúc với nhịp beat hip-hop hiện đại ngay lập tức leo thẳng lên vị trí số 1 thịnh hành.',
    content: `Sau thời gian ấp ủ, nam ca sĩ Sơn Tùng M-TP đã chính thức giới thiệu sản phẩm âm nhạc mới nhất mang đậm bản sắc văn hóa Việt Nam kết hợp cùng ngôn ngữ âm nhạc quốc tế.

Ca khúc sử dụng các thang âm ngũ cung mềm mại trên nền hòa âm điện tử thời thượng, tạo nên giai điệu vừa quen thuộc vừa bất ngờ cho người nghe.

"Tôi luôn muốn đưa âm hưởng nhạc cụ dân tộc Việt Nam vươn xa hơn, để bạn bè quốc tế thấy được vẻ đẹp sâu sắc của văn hóa phương Đông," nghệ sĩ chia sẻ trong đoạn clip hậu trường sản xuất âm nhạc.`,
    category: 'phim-nhac',
    subCategory: 'V-Pop',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Không gian phòng thu âm với hệ thống âm thanh hiện đại.',
    author: 'Thùy Chi',
    publishDate: '2026-08-20T06:45:00.000Z',
    views: 54100,
    likes: 4200,
    commentsCount: 310,
    isFeatured: true,
    tags: ['Sơn Tùng M-TP', 'V-Pop', 'Top Trending', 'Âm nhạc dân gian', 'Hit mới'],
    musicData: {
      artist: 'Sơn Tùng M-TP',
      album: 'Thanh Âm Đất Việt',
      duration: '3:45',
      rank: 2,
      genre: 'World Pop / Hip-Hop',
      toneType: 'acoustic'
    }
  },
  {
    id: 'art-opinion-1',
    title: 'Góc nhìn: Đọc sách và giữ gìn sự chú ý trong thời đại thông tin phân mảnh',
    summary: 'Làm sao để tâm trí không bị cuốn trôi bởi các video ngắn vài giây và lấy lại khả năng tư duy chiều sâu qua từng trang sách?',
    content: `Mỗi ngày chúng ta tiếp nhận hàng ngàn mẩu thông tin chớp nhoáng trên mạng xã hội. Thuật toán gợi ý khiến não bộ quen với sự thỏa mãn tức thì (instant gratification), nhưng đồng thời bào mòn khả năng tập trung kéo dài.

Việc dành ra 30 phút mỗi ngày để đọc một cuốn sách thực thụ không chỉ giúp tích lũy tri thức mà còn là bài tập rèn luyện tính kiên nhẫn, khả năng thấu cảm và tư duy phản biện.

"Đọc sách giống như việc tập thể dục cho trí não. Khi bạn chậm lại để suy ngẫm về một luận điểm, bạn đang xây dựng cho mình một bộ lọc tri thức vững chắc trước mọi làn sóng tin đồn," tác giả chia sẻ.`,
    category: 'goc-nhin',
    subCategory: 'Chuyên gia',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Góc đọc sách yên tĩnh giúp nuôi dưỡng chiều sâu tư duy.',
    author: 'TS. Nguyễn Hoàng Nam',
    publishDate: '2026-08-19T08:00:00.000Z',
    views: 16500,
    likes: 980,
    commentsCount: 62,
    tags: ['Góc nhìn', 'Văn hóa đọc', 'Tập trung', 'Tư duy phản biện', 'Tri thức']
  }
];

export const INITIAL_MUSIC_CHART = [
  { rank: 1, title: 'Resonance Anthem', artist: 'Anh Trai Say Hi', streams: '12.8M', change: '+2', audioTone: 440 },
  { rank: 2, title: 'Âm Hưởng Phương Đông', artist: 'Sơn Tùng M-TP', streams: '11.4M', change: 'NEW', audioTone: 523.25 },
  { rank: 3, title: 'Những Lời Hứa Bỏ Quên', artist: 'Vũ x Dear Jane', streams: '9.2M', change: '-1', audioTone: 392 },
  { rank: 4, title: 'Nấu Ăn Cho Em', artist: 'Đen Vâu ft. PiaLinh', streams: '8.7M', change: '0', audioTone: 349.23 },
  { rank: 5, title: 'Bật Tình Yêu Lên', artist: 'Tăng Duy Tân x Hòa Minzy', streams: '7.9M', change: '+1', audioTone: 659.25 }
];

export const INITIAL_MOVIE_BOXOFFICE = [
  { rank: 1, title: 'Lật Mặt 8: Vòng Tay Nắng Gió', director: 'Lý Hải', revenue: '420 Tỷ VNĐ', rating: 9.1, status: 'Đang chiếu' },
  { rank: 2, title: 'Mai - Bản Tái Bản Quốc Tế', director: 'Trấn Thành', revenue: '550 Tỷ VNĐ', rating: 8.9, status: 'Chiếu rạp' },
  { rank: 3, title: 'Kỳ Án Đất Rừng', director: 'Nguyễn Quang Dũng', revenue: '165 Tỷ VNĐ', rating: 8.4, status: 'Đang chiếu' },
  { rank: 4, title: 'Vương Triều Bí Ẩn', director: 'Victor Vũ', revenue: '120 Tỷ VNĐ', rating: 8.7, status: 'Sắp chiếu' }
];

export const FINANCE_TICKERS = [
  { symbol: 'VN-INDEX', value: '1,288.65', change: '+14.28 (+1.12%)', isPositive: true },
  { symbol: 'HNX-INDEX', value: '242.50', change: '+2.15 (+0.90%)', isPositive: true },
  { symbol: 'VÀNG SJC', value: '88.50 - 90.50 Tr/Lượng', change: '+500k', isPositive: true },
  { symbol: 'USD/VND', value: '25,410', change: '-15', isPositive: false },
  { symbol: 'EUR/VND', value: '27,650', change: '+80', isPositive: true },
  { symbol: 'XĂNG RON 95', value: '22,480 đ/lít', change: '-320đ', isPositive: false }
];
