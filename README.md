# Khuakhua ChunkFlow

Nền tảng học ngôn ngữ đa ngữ theo **phương pháp cụm từ (Chunking & Collocations)** với lộ trình từ **0 tới Great** qua **3 bước phản xạ**:
1. **Nghe nhịp cụm lõi** (kèm cảnh báo bẫy tiếng mẹ đẻ / L1 traps)
2. **Đổi 1 ô — Nói to hoặc Thầm lặng**
3. **Đặt câu về "Hôm nay của tôi"**
Liên hệ:0911972727
## Cấu trúc thư mục
- `index.html`: Giao diện Web/PWA chính
- `manifest.json` & `sw.js`: Hỗ trợ cài đặt lên màn hình chính điện thoại (PWA)
- `vercel.json`: Cấu hình deploy tĩnh trên Vercel
- `data/chunks-master.json`: Kho dữ liệu cụm từ chuẩn hóa 5 ngôn ngữ (`en`, `zh-TW`, `ja`, `ko`, `vi`)
- `apps-script/Code.gs`: Mã nguồn Google Apps Script kết nối Google Sheets + Telegram Bot + Gemini AI
