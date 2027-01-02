# TOEIC Practice 60 Ngày (200 → 550+ · ETS 2026 & 2027)

Ứng dụng web tĩnh (HTML/CSS/JS thuần, không cần backend hay framework) giúp tự học TOEIC 60 ngày theo lộ trình 200 → 550+, chạy trực tiếp trên **GitHub Pages** hoặc chạy cục bộ trên Windows với tự động lưu tiến độ ra ổ cứng.

---

## 1. Cách chạy

### Cách A · Chạy trên máy tính (Windows — tự lưu vĩnh viễn ra ổ cứng)
1. Mở file **`Chay-TOEIC-Tu-Luu.bat`** (cần Python 3).
2. Trình duyệt sẽ tự mở tại `http://127.0.0.1:8765/index.html`.
3. Toàn bộ tiến độ học tự động lưu vào `toeic-progress.json` (và bản dự phòng `toeic-progress.bak.json`) ngay trong thư mục dự án, không bị mất khi xóa cache hay tắt máy.

### Cách B · Học trực tuyến trên GitHub Pages (điện thoại & máy tính)
- Mở trực tiếp đường link GitHub Pages của repo (`index.html`).
- Tiến độ được lưu tự động trong `localStorage` của trình duyệt dưới khóa `toeic_multi_v1`.

> **Lưu ý đồng bộ giữa máy tính và điện thoại:** Vì ứng dụng là web tĩnh không dùng server đám mây, tiến độ trên điện thoại và máy tính **không tự đồng bộ qua mạng**. Khi muốn chuyển tiến độ giữa 2 thiết bị, vào mục **Luyện đề → 💾 Sao lưu / Khôi phục** để xuất file `.json` và nhập sang thiết bị kia.

---

## 2. Sao lưu & Khôi phục tiến độ
- Vào **Luyện đề (`practice.html`) → Tab `💾 Sao lưu / Khôi phục`**:
  - Bấm **`📤 Tải file sao lưu (.json)`** để lưu dự phòng.
  - Bấm **`📥 Khôi phục từ file (.json)`** để nạp lại tiến độ trên thiết bị mới.

---

## 3. Cấu trúc thư mục

```text
├── index.html                    # Trang chủ gọn nhẹ (Hôm nay + 4 chức năng)
├── roadmap.html                  # Lộ trình 60 ngày (Today Focus Mode, Quiz, Đồng nghĩa)
├── vocab.html                    # Từ vựng ETS 2027 (Bước 1 Học → Bước 2 Nghe & Gõ + SRS)
├── listening.html                # Listening Lab (Test, Đục lỗ, Chép câu, Shadowing A–B)
├── practice.html                 # Bộ đề Reading, Sổ tay câu sai, Công thức, Sao lưu JSON
├── toeic-reading-practice.html   # Giao diện làm đề Reading chi tiết & Luyện chuyên đề (cross)
├── assets/
│   ├── app-shell.css             # Giao diện dùng chung & tối ưu mobile (360px+)
│   └── app-shell.js              # Điều hướng, lưu trữ, đồng bộ đĩa, audio US/UK, tính điểm
├── data/
│   ├── roadmap-200.js            # Dữ liệu lộ trình 60 ngày (411 nhiệm vụ, 480 quiz, 300 đồng nghĩa)
│   ├── ets2027-vocab.js          # 1.370 từ vựng ETS 2027
│   ├── ets2027-vocab-rich.js     # Từ loại (POS), Collocation, Ví dụ, Word Family, Bẫy ETS
│   ├── ets2027-ipa.js            # Phiên âm IPA
│   ├── ets2027-audio.js          # Chỉ mục audio US/UK & IPA chuẩn từ điển cho 1.370 từ
│   ├── vocab_audio/us|uk/        # File MP3 phát âm từng từ (US mặc định, UK tùy chọn)
│   ├── ets2027-listening.js      # 10 đề Listening ETS 2027 (1.000 câu)
│   ├── ets2027-test01..10.js     # 10 đề Reading ETS 2027
│   └── ets2026-test01..10.js     # 10 đề Reading ETS 2026
├── tools/
│   ├── build_vocab_audio.py      # Script tải audio người thật + tạo MP3 neural en-US dự phòng
│   └── validate.js               # Script kiểm tra toàn vẹn dữ liệu & cú pháp (Node.js)
├── toeic_server.py               # Server Python local lưu tiến độ vào toeic-progress.json
└── Chay-TOEIC-Tu-Luu.bat         # File khởi chạy nhanh trên Windows
```

---

## 4. Nguồn âm thanh phát âm & Giấy phép
- **Giọng mặc định:** Anh–Mỹ (**US**), có tùy chọn chuyển sang Anh–Anh (**UK**) trong trang Từ vựng.
- **Bản ghi người bản xứ (`usSource: "wiktionary"` / `ukSource: "wiktionary"`):** Thu thập từ **Wiktionary / Wikimedia Commons** thông qua Free Dictionary API (`https://api.dictionaryapi.dev`), phát hành theo giấy phép **CC-BY-SA** (cho phép sử dụng và phân phối lại).
- **Âm thanh tạo máy chất lượng cao (`usSource: "neural"`):** Dành cho các từ/cụm từ chưa có bản ghi US người thật trên Wiktionary, tạo bằng **Microsoft Edge Neural TTS (`en-US-AriaNeural`)** và lưu sẵn dạng MP3 trong `data/vocab_audio/us/` để hoạt động ổn định, không phụ thuộc giọng máy của từng trình duyệt.
- **Dự phòng cuối cùng:** Chỉ dùng `window.speechSynthesis` (chọn tường minh giọng `en-US`) nếu file MP3 không tải được.

---

## 5. Kiểm tra dữ liệu tự động
Chạy bằng Node.js sau mỗi lần sửa dữ liệu hoặc giao diện:

```bash
node tools/validate.js
```
