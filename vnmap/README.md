# 🇻🇳 Việt Nam Satellite Pro 2026 — v5.0 National Atlas

Ứng dụng web & PWA **Bản đồ Vệ tinh & Atlat Địa lý – Hành chính Quốc gia 2D/3D** toàn quốc Việt Nam theo **Nghị quyết 202/2025/QH15 (34 Tỉnh/Thành phố trực thuộc Trung ương sau sáp nhập)** — tách biệt hoàn toàn thư mục với bản chuyên sâu Tỉnh Cà Mau (`/map/`).

- 🌐 **Bản đồ trực tuyến:** `https://nguyenthanhazt.tech/vnmap/`
- 📊 **Thống kê truy cập 34 tỉnh:** `https://nguyenthanhazt.tech/vnmap/stats.html`
- 🧭 **Bản chuyên sâu Tỉnh Cà Mau (64 xã/phường):** `https://nguyenthanhazt.tech/map/`

## 6 Gói Nâng Cấp Lõi Bản Đồ Việt Nam v5.0 National Atlas

1. **🗺️ Ranh Giới 34/34 Tỉnh Hoàn Chỉnh & Bản Đồ Màu Chuyên Đề (Choropleth Atlas)**: Vá đầy đủ đa giác Quảng Ninh (57 đỉnh) → **34/34 tỉnh** có ranh giới liền mạch; tô màu theo 6 chuyên đề (**34 Tỉnh 2026 · Sáp nhập 23/11 · Mật độ dân số · Diện tích km² · 6 Vùng kinh tế · Đã đi qua**) kèm hộp chú giải nổi.
2. **🏛️ Nhãn Thông Minh Theo Zoom, 14 Đảo & 4 Cực + Tự Động Nạp Xã/Phường (`Z12+`)**: Zoom xa hiện 6 TP TW, Biển Đông, Hoàng Sa/Trường Sa & 4 Cực; `Z8+` tự hiện **14 Đảo & Đặc khu biển đảo**; `Z12+` tự nạp ranh giới Xã/Phường mới ngay tâm màn hình.
3. **🌊 Địa Lý Tự Nhiên, Giao Thông Huyết Mạch & Di Sản VN**: Bật/tắt **7 Hệ thống Sông lớn**, **15 Đỉnh núi & Tứ đại đỉnh đèo**, **QL1A · Đường Hồ Chí Minh · Đường sắt Thống Nhất**, và **18 Di sản UNESCO & Vườn Quốc Gia**.
4. **🔄 Đối Chiếu Trực Quan 63 Tỉnh (Trước 2025) ↔ 34 Tỉnh (2026)**: Hiển thị 29 mũi tên hợp nhất từ các tỉnh cũ về trung tâm hành chính mới kèm thẻ giải thích chi tiết.
5. **🎨 7 Nền Bản Đồ Chuyên Dụng & Thanh Trượt Tinh Chỉnh**: Thêm **Địa hình Đồng mức (OpenTopoMap)**, **Atlat Đêm Neon (CARTO Dark)** & **Atlat Hành chính (CARTO Voyager)** + thanh trượt **Độ đậm ranh giới (`1–5px`)** & **Độ rõ nền vệ tinh (`25–100%`)**.
6. **🖼️ Map Snapshot Studio HD (1200×1600)**: Xuất ảnh bản đồ Việt Nam HD vector sắc nét (0 lỗi CORS) theo đúng chuyên đề đang bật, kèm **Tiêu đề, Chú giải màu, La bàn Bắc (N), Thước tỷ lệ km, Hoàng Sa/Trường Sa & Mã QR**.

## Nền Tảng v4.0 Flagship & v3.0 Ultra Đã Tích Hợp Đầy Đủ

1. **⛰️ Địa Hình Núi 3D DEM Thật & Biểu Đồ Độ Cao Tuyến Đường / GIS**: Bật địa hình nổi 3D DEM (AWS Terrarium + Hillshade, độ nổi `1.0x / 1.8x / 2.6x`) cho Fansipan, Mã Pí Lèng, Đèo Hải Vân, Đà Lạt + tự động dựng **Biểu đồ Mặt cắt Độ cao SVG** (đỉnh cao nhất, tổng leo/xuống dốc) ngay dưới Chỉ đường OSRM & Đo GIS.
2. **💨 Trung Tâm Khí Tượng, AQI/PM2.5 & Lớp Gió Động Live**: Đo chỉ số không khí **AQI & Bụi mịn PM2.5/PM10**, biểu đồ nhiệt độ & mưa 24h, dự báo 7 ngày (Open-Meteo Air Quality & Forecast) + **Lớp Gió Động Canvas 60fps** phủ trực tiếp lên bản đồ 2D.
3. **🧠 Trợ Lý Lập Kế Hoạch Du Lịch Xuyên Việt Thông Minh**: Chọn điểm đi, số ngày (2–10 ngày), ngân sách, phương tiện & phong cách → tự ghép tuyến tối ưu qua 34 tỉnh kèm địa danh, đặc sản thật, dự toán chi phí chi tiết, **Bay 3D tuyến**, **Xuất Ảnh Lịch Trình HD (1080×1440 + QR)** & **In / Lưu PDF**.
4. **📔 Nhật Ký Hành Trình Kèm Ảnh Thật (IndexedDB) & Travel Replay**: Chụp/chọn ảnh thật tự nén lưu riêng tư trên máy, tự đóng dấu Hộ chiếu, sao lưu/khôi phục trọn bộ 1 chạm qua tệp **`.vnmap-backup`** (Nhật ký + Hộ chiếu + CRM) & trình phát lại **Travel Replay** vẽ đường bay qua từng mốc kỷ niệm.
5. **🔎 Kính Lúp Soi Vệ Tinh Kép (X-Ray Loupe) & Đổi Tọa Độ Quốc Gia WGS-84 ↔ VN-2000**: Vòng kính lúp kéo thả trực tiếp trên bản đồ 2D với 3 chế độ (`🛰️ +3x`, `🕰️ Wayback 2014`, `🗺️ Đường phố`) + chuyển đổi 2 chiều **WGS-84 ↔ VN-2000** theo bảng **Kinh tuyến trục chính thức của cả 34 Tỉnh/Thành mới 2026** (Múi 3° & 6°).
6. **🎬 Chế Độ Trình Chiếu Điện Ảnh Cinema / TV & Phím Tắt PC Pro**: Ẩn toàn bộ nút HUD, tự trình chiếu 3D DEM 38 địa danh 3 miền kèm phụ đề điện ảnh & thuyết minh 44/44 MP3 + bộ 10 phím tắt PC Pro (`/`, `3`, `T`, `W`, `L`, `C`, `Space`, `F`, `Esc`, `?`).

## Nền Tảng v3.0 Ultra Đã Tích Hợp Đầy Đủ

- **🗺️ 34/34 Tỉnh Lazy-Load (`3.320` Xã/Phường mới)** & tìm kiếm xã/phường toàn quốc; **📡 Hạ tầng 2030** (Cao tốc, 23 Sân bay, 12 Cảng biển, Đường sắt 350km/h); **🚗 Turn-by-Turn OSRM + EV/Fuel Cost + Bám GPS**; **⚖️ So sánh 2 Tỉnh A vs B**; **🕰️ Wayback 2014–2026 A/B**; **🍜 68 Đặc sản (56 ảnh thật)** & **🛂 Hộ Chiếu 34 Tỉnh + 📮 Bưu thiếp HD**; **📥 Tải Offline 44/44 MP3** tiếng Việt thật.
