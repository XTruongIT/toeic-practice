// Lộ trình 60 ngày chinh phục TOEIC (200 -> 550-650+)
// Thời gian: 01/01/2027 -> 01/03/2027 (năm 2027 không nhuận, tháng 2 có 28 ngày)
window.TOEIC_ROADMAP_60 = {
  meta: {
    title: "Lộ trình 60 ngày chinh phục TOEIC (200 → 600+)",
    subtitle: "Thiết kế riêng cho người bắt đầu từ mức 200 điểm · Từ 01/01/2027 đến 01/03/2027 · Mỗi ngày 60–90 phút",
    startDate: "2027-01-01",
    endDate: "2027-03-01",
    startLevel: 200,
    targetLevel: "550–650+"
  },
  phases: [
    {
      id: 1,
      days: [1, 15],
      name: "Chặng 1 · Xây nền móng (200 → 350+)",
      range: "01/01 → 15/01/2027",
      goal: "Xóa sợ tiếng Anh, nắm chắc 7 công thức ngữ pháp gốc Part 5, nghe rõ câu đơn Part 1–2 ở tốc độ 0.85x và tích lũy 225 từ vựng ETS 2027 đầu tiên.",
      focus: [
        "Không bấm giờ — bật Chấm ngay để học từ từng câu giải thích",
        "Nghe đục lỗ mức Dễ + chép câu tốc độ 0.85x (Part 1 & Part 2 · Test 01–04)",
        "Vững 4 từ loại (Danh–Động–Tính–Trạng), Thì, Giới từ, Liên từ & Đại từ (Part 5)",
        "Học đều 15 từ vựng ETS 2027 mỗi ngày + dọn Sổ lỗi cuối tuần"
      ]
    },
    {
      id: 2,
      days: [16, 30],
      name: "Chặng 2 · Tăng tốc phản xạ (350 → 450+)",
      range: "16/01 → 30/01/2027",
      goal: "Nâng tốc độ nghe Part 1–2 lên 1.0x, làm chủ hội thoại ngắn Part 3, xử lý trọn vẹn Part 5–6 và làm quen đọc hiểu đoạn đơn Part 7 (tổng 450 từ vựng).",
      focus: [
        "Đưa Part 1–2 về tốc độ thi thật 1.0x, luyện bẫy trả lời gián tiếp",
        "Chạm ngõ & luyện sâu Part 3 (Đục lỗ Trung bình + Chép thoại · Test 01–06)",
        "Chinh phục Part 6 (điền từ + điền câu theo mạch văn) kết hợp Part 5",
        "Đọc hiểu đoạn đơn Part 7 bằng kỹ thuật Skim & Scan không cần dịch từng chữ"
      ]
    },
    {
      id: 3,
      days: [31, 45],
      name: "Chặng 3 · Bứt phá Part 3·4·7 (450 → 550+)",
      range: "31/01 → 14/02/2027",
      goal: "Chinh phục bài nói ngắn Part 4 ở tốc độ thật 1.0x, rèn sức bền đọc 54 câu Part 7 (đoạn đơn → đoạn đôi → đoạn ba) và nâng tổng vốn từ lên 675 từ.",
      focus: [
        "Làm chủ 10 dạng bài nói Part 4 (Thông báo, Tin nhắn thoại, Quảng cáo · Test 04–09)",
        "Nâng độ khó Nghe đục lỗ lên mức Khó (55%) ở tốc độ 1.0x để tai bắt chi tiết tốt",
        "Luyện trọn vẹn Part 7 (54 câu/đề), thuần thục câu điền câu [1]–[4] & liên kết đa đoạn",
        "Dùng Sổ lỗi phân tích nhóm câu hay sai nhất để vá dứt điểm"
      ]
    },
    {
      id: 4,
      days: [46, 60],
      name: "Chặng 4 · Tổng duyệt đề thật (550 → 650+)",
      range: "15/02 → 01/03/2027",
      goal: "Hoàn thành 100% vốn từ ETS 2027 (54 ngày học + 6 ngày tổng ôn), luyện sức bền Full Test 200 câu bấm giờ thật và tối ưu chiến thuật ăn điểm 600+.",
      focus: [
        "Full Listening 100 câu (Test 06–10) kết hợp chữa sâu + chép câu các đoạn khó",
        "Full Reading 100 câu bấm giờ chuẩn 75 phút (ETS 2027 T06–T10 & ETS 2026 T01–T10)",
        "Hoàn tất 15 từ cuối (N46–N54) và 6 ngày tổng ôn từ gắn sao / hay quên (N55–N60)",
        "Rà sạch Sổ lỗi, giữ tâm lý vững vàng và phong độ cao nhất trước ngày 01/03/2027"
      ]
    }
  ],
  days: [
    // ===================== CHẶNG 1: NGÀY 1 – 15 (200 -> 350+) =====================
    {
      day: 1,
      date: "2027-01-01",
      phase: 1,
      title: "Khởi động: 15 từ đầu tiên + 7 công thức gốc + Tranh Part 1",
      targetTime: "60–75 phút",
      tip: "Mức 200đ chưa cần bấm giờ! Hãy bật 'Chấm ngay', nghe tốc độ 0.85x và đọc kỹ giải thích từng câu để hiểu bản chất thay vì đoán mò.",
      tasks: [
        {
          id: "d1_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 1 (Flashcard + Mini-quiz cuối buổi)",
          btn: "📘 Học 15 từ Ngày 1",
          act: { type: "ets2027_vocab", day: 1 }
        },
        {
          id: "d1_2",
          kind: "cheat",
          text: "Đọc kỹ Công thức Part 5 (từ loại Danh–Động–Tính–Trạng) & mẹo nhìn tranh Part 1",
          btn: "📌 Mở Công thức",
          act: { type: "cheat" }
        },
        {
          id: "d1_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 1 (ETS 2027 LC Test 01 · tốc độ 0.85x · 6 tranh)",
          btn: "🧩 Đục lỗ P1 T01",
          act: { type: "lc", test: 1, part: 1, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d1_4",
          kind: "reading",
          text: "Làm 15 câu Part 5 đầu tiên của ETS 2027 — Test 01 (Q101–115, bật Chấm ngay)",
          btn: "📄 Part 5 ETS 2027 T01",
          act: { type: "deck", id: "ets2027_t01", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 2,
      date: "2027-01-02",
      phase: 1,
      title: "Chép câu tả tranh Part 1 & Hoàn tất Part 5 Test 01",
      targetTime: "60–75 phút",
      tip: "Khi chép câu Part 1, để ý đuôi -ing (đang làm gì) và bị động is being + V3. Nếu bí từ, dùng nút Gợi ý từng từ — đừng bỏ cuộc sớm!",
      tasks: [
        {
          id: "d2_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 2 (ôn nhẩm lại 3–5 từ khó của Ngày 1)",
          btn: "📘 Học 15 từ Ngày 2",
          act: { type: "ets2027_vocab", day: 2 }
        },
        {
          id: "d2_2",
          kind: "dictation",
          text: "Nghe chép cả câu Part 1 Test 01 (0.85x — gõ trọn từng câu miêu tả tranh)",
          btn: "✍️ Chép câu P1 T01",
          act: { type: "lc", test: 1, part: 1, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d2_3",
          kind: "listening",
          text: "Làm bài nghe Part 1 Test 01 (6 câu tranh, kiểm tra khả năng loại đáp án sai)",
          btn: "🎧 Đề P1 T01",
          act: { type: "lc", test: 1, part: 1, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d2_4",
          kind: "reading",
          text: "Hoàn thành 15 câu Part 5 còn lại của ETS 2027 — Test 01 (Q116–130)",
          btn: "📄 Part 5 ETS 2027 T01",
          act: { type: "deck", id: "ets2027_t01", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 3,
      date: "2027-01-03",
      phase: 1,
      title: "Làm quen Part 2 — Bắt từ để hỏi Who / Where / When",
      targetTime: "65–75 phút",
      tip: "Trong Part 2, 3 từ đầu tiên của câu hỏi quyết định 70% đáp án! Tập nghe thật rõ từ để hỏi (Who/When/Where/Why/How) trước khi quan tâm phần sau.",
      tasks: [
        {
          id: "d3_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 3 (nghe phát âm từng từ và đọc to theo)",
          btn: "📘 Học 15 từ Ngày 3",
          act: { type: "ets2027_vocab", day: 3 }
        },
        {
          id: "d3_2",
          kind: "cheat",
          text: "Xem mẹo Part 2 (câu hỏi Wh-, Yes/No và cách né bẫy lặp từ đồng âm)",
          btn: "📌 Mẹo Part 2",
          act: { type: "cheat" }
        },
        {
          id: "d3_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 2 Test 01 (0.85x · tập trung 12 câu đầu Q7–18)",
          btn: "🧩 Đục lỗ P2 T01",
          act: { type: "lc", test: 1, part: 2, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d3_4",
          kind: "review",
          text: "Mở Sổ lỗi xem lại những câu sai ở Part 5 Test 01 và ghi nhớ lý do sai",
          btn: "📒 Xem Sổ lỗi",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 4,
      date: "2027-01-04",
      phase: 1,
      title: "Chép câu hỏi đáp Part 2 T01 & Khởi động Part 5 Test 02",
      targetTime: "65–80 phút",
      tip: "Gặp câu Part 5 có 4 đáp án cùng gốc từ (ví dụ: manage / manager / management / managerial), chỉ cần nhìn 2 từ trước & sau chỗ trống là chọn được ngay.",
      tasks: [
        {
          id: "d4_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 4 (làm Mini-quiz kiểm tra trí nhớ)",
          btn: "📘 Học 15 từ Ngày 4",
          act: { type: "ets2027_vocab", day: 4 }
        },
        {
          id: "d4_2",
          kind: "dictation",
          text: "Nghe đục lỗ nốt 13 câu sau (Q19–31) + chép 10 câu hỏi ngắn Part 2 Test 01 (0.85x)",
          btn: "✍️ Chép câu P2 T01",
          act: { type: "lc", test: 1, part: 2, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d4_3",
          kind: "reading",
          text: "Làm 15 câu Part 5 đầu của ETS 2027 — Test 02 (Q101–115, chú ý Thì & Chia động từ)",
          btn: "📄 Part 5 ETS 2027 T02",
          act: { type: "deck", id: "ets2027_t02", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 5,
      date: "2027-01-05",
      phase: 1,
      title: "Kiểm tra phản xạ Part 2 T01 & Chốt Part 5 Test 02",
      targetTime: "65–80 phút",
      tip: "Sau khi nghe đục lỗ và chép câu xong, làm lại bài Test Part 2 T01 bạn sẽ thấy tai bắt rõ hẳn lên — đó chính là cảm giác tiến bộ thật!",
      tasks: [
        {
          id: "d5_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 5 (tích lũy đủ 75 từ đầu tiên)",
          btn: "📘 Học 15 từ Ngày 5",
          act: { type: "ets2027_vocab", day: 5 }
        },
        {
          id: "d5_2",
          kind: "listening",
          text: "Làm trọn 25 câu Part 2 Test 01 (tốc độ 0.85x, mục tiêu đạt từ 14/25 trở lên)",
          btn: "🎧 Đề P2 T01",
          act: { type: "lc", test: 1, part: 2, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d5_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 1 Test 02 (6 bức tranh mới · tốc độ 0.85x)",
          btn: "🧩 Đục lỗ P1 T02",
          act: { type: "lc", test: 2, part: 1, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d5_4",
          kind: "reading",
          text: "Hoàn thành 15 câu Part 5 còn lại của ETS 2027 — Test 02 (Q116–130)",
          btn: "📄 Part 5 ETS 2027 T02",
          act: { type: "deck", id: "ets2027_t02", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 6,
      date: "2027-01-06",
      phase: 1,
      title: "Chép tranh Part 1 T02 & Phân biệt Giới từ – Liên từ",
      targetTime: "65–75 phút",
      tip: "Cặp hay nhầm nhất ở mức 200–350đ là 'Because (+ mệnh đề)' vs 'Because of (+ danh từ)' và 'Although' vs 'Despite'. Ôn kỹ bảng này hôm nay nhé!",
      tasks: [
        {
          id: "d6_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 6 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 6",
          act: { type: "ets2027_vocab", day: 6 }
        },
        {
          id: "d6_2",
          kind: "dictation",
          text: "Nghe chép cả câu Part 1 Test 02 (0.85x — chú ý giới từ chỉ vị trí: on, next to, behind)",
          btn: "✍️ Chép câu P1 T02",
          act: { type: "lc", test: 2, part: 1, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d6_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 2 Test 02 (0.85x · luyện 15 câu đầu)",
          btn: "🧩 Đục lỗ P2 T02",
          act: { type: "lc", test: 2, part: 2, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d6_4",
          kind: "cheat",
          text: "Ôn bảng Công thức Giới từ (in/on/at/by/until) & Liên từ (although/despite/while)",
          btn: "📌 Ôn Giới từ & Liên từ",
          act: { type: "cheat" }
        }
      ]
    },
    {
      day: 7,
      date: "2027-01-07",
      phase: 1,
      title: "Tổng kết Tuần 1 — Vá lỗ hổng & Chốt vượt 100 từ vựng",
      targetTime: "60–70 phút",
      tip: "Cuối tuần không nhồi đề mới! Chỉ cần xử lý gọn những câu bạn đã làm sai trong Tuần 1 là kiến thức bám chắc gấp đôi.",
      tasks: [
        {
          id: "d7_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 7 (cán mốc 105 từ vựng tuần đầu tiên!)",
          btn: "📘 Học 15 từ Ngày 7",
          act: { type: "ets2027_vocab", day: 7 }
        },
        {
          id: "d7_2",
          kind: "review",
          text: "Xem Biểu đồ phân tích Sổ lỗi để biết nhóm ngữ pháp nào đang sai nhiều nhất",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d7_3",
          kind: "review",
          text: "Làm lại toàn bộ câu sai trong Tuần 1 cho đến khi đúng ít nhất 80%",
          btn: "🔁 Làm lại câu sai",
          act: { type: "mistake", tab: "retry" }
        },
        {
          id: "d7_4",
          kind: "listening",
          text: "Làm đề kiểm tra Part 1 Test 02 (6 câu tranh · 0.85x · phấn đấu 5/6 câu)",
          btn: "🎧 Đề P1 T02",
          act: { type: "lc", test: 2, part: 1, mode: "test", diff: "easy", rate: 0.85 }
        }
      ]
    },
    {
      day: 8,
      date: "2027-01-08",
      phase: 1,
      title: "Tuần 2: Phản xạ Part 2 T02 & Khởi động Part 5 Test 03",
      targetTime: "65–80 phút",
      tip: "Với câu hỏi lựa chọn 'A or B' ở Part 2, tuyệt đối loại ngay đáp án mở đầu bằng Yes/No — đáp án đúng thường chọn 1 trong 2 hoặc nói 'Either is fine'.",
      tasks: [
        {
          id: "d8_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 8 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 8",
          act: { type: "ets2027_vocab", day: 8 }
        },
        {
          id: "d8_2",
          kind: "dictation",
          text: "Nghe chép câu Part 2 Test 02 (0.85x · tập trung các câu Yes/No và câu lựa chọn 'or')",
          btn: "✍️ Chép câu P2 T02",
          act: { type: "lc", test: 2, part: 2, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d8_3",
          kind: "listening",
          text: "Làm trọn 25 câu Part 2 Test 02 (tốc độ 0.85x, đọc kỹ script những câu sai)",
          btn: "🎧 Đề P2 T02",
          act: { type: "lc", test: 2, part: 2, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d8_4",
          kind: "reading",
          text: "Làm 15 câu Part 5 đầu của ETS 2027 — Test 03 (Q101–115, bật Chấm ngay)",
          btn: "📄 Part 5 ETS 2027 T03",
          act: { type: "deck", id: "ets2027_t03", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 9,
      date: "2027-01-09",
      phase: 1,
      title: "Tranh tả vật & Bối cảnh Part 1 T03 + Nốt Part 5 Test 03",
      targetTime: "65–75 phút",
      tip: "Tranh không có người trong Part 1 cực hay gài bẫy 'is being + V3' (đang được làm bởi ai đó). Không thấy người trong tranh → mạnh dạn loại câu có 'being'!",
      tasks: [
        {
          id: "d9_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 9 (chú ý ghi nhớ cụm động từ & giới từ đi kèm)",
          btn: "📘 Học 15 từ Ngày 9",
          act: { type: "ets2027_vocab", day: 9 }
        },
        {
          id: "d9_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 1 Test 03 (0.85x · 6 tranh)",
          btn: "🧩 Đục lỗ P1 T03",
          act: { type: "lc", test: 3, part: 1, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d9_3",
          kind: "dictation",
          text: "Nghe chép cả câu Part 1 Test 03 (0.85x — ghi nhớ cấu trúc tả đồ vật & trạng thái)",
          btn: "✍️ Chép câu P1 T03",
          act: { type: "lc", test: 3, part: 1, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d9_4",
          kind: "reading",
          text: "Hoàn thành 15 câu Part 5 sau của ETS 2027 — Test 03 (Q116–130)",
          btn: "📄 Part 5 ETS 2027 T03",
          act: { type: "deck", id: "ets2027_t03", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 10,
      date: "2027-01-10",
      phase: 1,
      title: "Giải mã câu trả lời gián tiếp Part 2 T03 & Đại từ Part 5",
      targetTime: "65–75 phút",
      tip: "Trong đề ETS mới, Part 2 rất chuộng câu trả lời gián tiếp như 'I'm not sure', 'Ask the manager', 'Check the schedule'. Đừng tìm mỗi câu trả lời thẳng!",
      tasks: [
        {
          id: "d10_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 10 (đạt 150 từ — 1/6 chặng đường!)",
          btn: "📘 Học 15 từ Ngày 10",
          act: { type: "ets2027_vocab", day: 10 }
        },
        {
          id: "d10_2",
          kind: "cheat",
          text: "Ôn bảng Đại từ (he/him/his/himself), Từ hạn định & Mệnh đề quan hệ who/which/whose",
          btn: "📌 Ôn Đại từ & MĐQH",
          act: { type: "cheat" }
        },
        {
          id: "d10_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 2 Test 03 (0.85x · luyện bắt ý câu trả lời gián tiếp)",
          btn: "🧩 Đục lỗ P2 T03",
          act: { type: "lc", test: 3, part: 2, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d10_4",
          kind: "review",
          text: "Đọc lại danh sách câu sai ở Part 5 Test 02–03 trong Sổ lỗi",
          btn: "📒 Xem Sổ lỗi",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 11,
      date: "2027-01-11",
      phase: 1,
      title: "Chép câu Part 2 T03 & Mở đầu Part 5 Test 04",
      targetTime: "65–80 phút",
      tip: "Khi làm câu từ vựng Part 5 (4 đáp án khác nghĩa hoàn toàn), đừng dịch cả câu dài dòng — hãy dịch Chủ ngữ + Động từ + Tân ngữ quanh chỗ trống trước.",
      tasks: [
        {
          id: "d11_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 11 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 11",
          act: { type: "ets2027_vocab", day: 11 }
        },
        {
          id: "d11_2",
          kind: "dictation",
          text: "Nghe chép câu Part 2 Test 03 (0.85x · chọn 12–15 câu khó để chép thật kỹ)",
          btn: "✍️ Chép câu P2 T03",
          act: { type: "lc", test: 3, part: 2, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d11_3",
          kind: "listening",
          text: "Làm bài nghe kiểm tra Part 1 Test 03 (6 câu tranh · 0.85x)",
          btn: "🎧 Đề P1 T03",
          act: { type: "lc", test: 3, part: 1, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d11_4",
          kind: "reading",
          text: "Làm 15 câu Part 5 đầu của ETS 2027 — Test 04 (Q101–115, bật Chấm ngay)",
          btn: "📄 Part 5 ETS 2027 T04",
          act: { type: "deck", id: "ets2027_t04", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 12,
      date: "2027-01-12",
      phase: 1,
      title: "Kiểm tra Part 2 T03 & Hoàn thành trọn bộ Part 5 Test 04",
      targetTime: "70–80 phút",
      tip: "Bạn đã đi qua 4 bộ Part 5 (120 câu)! Hãy để ý các mẫu câu lặp đi lặp lại: sau 'be' là Tính từ/V-ing/V3, sau giới từ là Danh từ/V-ing.",
      tasks: [
        {
          id: "d12_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 12 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 12",
          act: { type: "ets2027_vocab", day: 12 }
        },
        {
          id: "d12_2",
          kind: "listening",
          text: "Làm trọn 25 câu Part 2 Test 03 (0.85x · phấn đấu đạt từ 16/25 câu đúng)",
          btn: "🎧 Đề P2 T03",
          act: { type: "lc", test: 3, part: 2, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d12_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 1 Test 04 (0.85x · 6 tranh)",
          btn: "🧩 Đục lỗ P1 T04",
          act: { type: "lc", test: 4, part: 1, mode: "cloze", diff: "easy", rate: 0.85 }
        },
        {
          id: "d12_4",
          kind: "reading",
          text: "Làm nốt 15 câu Part 5 còn lại của ETS 2027 — Test 04 (Q116–130)",
          btn: "📄 Part 5 ETS 2027 T04",
          act: { type: "deck", id: "ets2027_t04", parts: [5], exam: false }
        }
      ]
    },
    {
      day: 13,
      date: "2027-01-13",
      phase: 1,
      title: "Chinh phục trọn bộ Part 1 T04 & Đục lỗ Part 2 Test 04",
      targetTime: "65–75 phút",
      tip: "Hôm nay tập trung rèn tai! Sau khi gõ đúng câu chép Part 1, hãy đọc to lại 1 lần để tai và miệng cùng nhớ âm nối tiếng Anh.",
      tasks: [
        {
          id: "d13_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 13 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 13",
          act: { type: "ets2027_vocab", day: 13 }
        },
        {
          id: "d13_2",
          kind: "dictation",
          text: "Nghe chép cả câu Part 1 Test 04 (0.85x — mục tiêu chính xác ≥85%)",
          btn: "✍️ Chép câu P1 T04",
          act: { type: "lc", test: 4, part: 1, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d13_3",
          kind: "listening",
          text: "Làm đề kiểm tra Part 1 Test 04 (6 câu tranh · 0.85x · mục tiêu 5–6/6)",
          btn: "🎧 Đề P1 T04",
          act: { type: "lc", test: 4, part: 1, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d13_4",
          kind: "dictation",
          text: "Nghe đục lỗ mức Dễ Part 2 Test 04 (0.85x · luyện đều 25 câu)",
          btn: "🧩 Đục lỗ P2 T04",
          act: { type: "lc", test: 4, part: 2, mode: "cloze", diff: "easy", rate: 0.85 }
        }
      ]
    },
    {
      day: 14,
      date: "2027-01-14",
      phase: 1,
      title: "Chép câu Part 2 T04 & Tổng rà soát Sổ lỗi Chặng 1",
      targetTime: "65–75 phút",
      tip: "Ngày mai là Checkpoint Chặng 1! Dành hôm nay dọn sạch Sổ lỗi Part 5 từ Test 01 đến Test 04 để biến mọi lỗi cũ thành điểm chắc chắn.",
      tasks: [
        {
          id: "d14_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 14 (cán mốc 210 từ vựng!)",
          btn: "📘 Học 15 từ Ngày 14",
          act: { type: "ets2027_vocab", day: 14 }
        },
        {
          id: "d14_2",
          kind: "dictation",
          text: "Nghe chép câu Part 2 Test 04 (0.85x · tập trung các câu trần thuật không có dấu '?')",
          btn: "✍️ Chép câu P2 T04",
          act: { type: "lc", test: 4, part: 2, mode: "sentence", diff: "easy", rate: 0.85 }
        },
        {
          id: "d14_3",
          kind: "review",
          text: "Kiểm tra Phân tích Sổ lỗi cuối Tuần 2 xem dạng ngữ pháp nào cần ôn thêm",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d14_4",
          kind: "review",
          text: "Làm lại toàn bộ câu sai Part 5 (Test 01–04) trong Sổ lỗi",
          btn: "🔁 Dọn sạch Sổ lỗi",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 15,
      date: "2027-01-15",
      phase: 1,
      title: "Checkpoint Chặng 1 — Về đích 350+ & Kiểm chứng nền tảng",
      targetTime: "70–85 phút",
      tip: "Chúc mừng hoàn thành Chặng 1! Hôm nay thử sức Part 5 trên bộ đề lạ ETS 2026 T01: nếu đúng từ 18/30 câu trở lên là bạn đã vượt xa mốc 200đ ban đầu!",
      tasks: [
        {
          id: "d15_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 15 (hoàn tất 225 từ nền tảng Chặng 1)",
          btn: "📘 Học 15 từ Ngày 15",
          act: { type: "ets2027_vocab", day: 15 }
        },
        {
          id: "d15_2",
          kind: "listening",
          text: "Làm đề kiểm tra Part 2 Test 04 (25 câu · 0.85x · mục tiêu ≥17/25)",
          btn: "🎧 Đề P2 T04",
          act: { type: "lc", test: 4, part: 2, mode: "test", diff: "easy", rate: 0.85 }
        },
        {
          id: "d15_3",
          kind: "reading",
          text: "Thử sức trọn 30 câu Part 5 bộ đề mới ETS 2026 — Test 01 (kiểm chứng nền tảng)",
          btn: "📄 Checkpoint P5 2026 T01",
          act: { type: "deck", id: "ets2026_t01", parts: [5], exam: false }
        },
        {
          id: "d15_4",
          kind: "review",
          text: "Làm lại ngay các câu vừa sai ở bài Checkpoint để chốt vững kiến thức",
          btn: "🔁 Chữa lỗi Checkpoint",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },

    // ===================== CHẶNG 2: NGÀY 16 – 30 (350 -> 450+) =====================
    {
      day: 16,
      date: "2027-01-16",
      phase: 2,
      title: "Chào Chặng 2: Làm quen Part 6 & Nâng tốc độ Part 1 lên 1.0x",
      targetTime: "70–80 phút",
      tip: "Từ hôm nay Part 1–2 sẽ chuyển dần sang tốc độ thi thật 1.0x! Còn Part 6 giống Part 5 nhưng phải đọc câu trước & câu sau chỗ trống để bắt mạch văn.",
      tasks: [
        {
          id: "d16_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 16 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 16",
          act: { type: "ets2027_vocab", day: 16 }
        },
        {
          id: "d16_2",
          kind: "cheat",
          text: "Đọc chiến thuật Part 6: cách xử lý 4 câu điền cả câu (sentence insertion)",
          btn: "📌 Mẹo Part 6",
          act: { type: "cheat" }
        },
        {
          id: "d16_3",
          kind: "listening",
          text: "Làm bài nghe Part 1 Test 05 ở tốc độ thật 1.0x (6 tranh · kiểm tra phản xạ)",
          btn: "🎧 Đề P1 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 1, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d16_4",
          kind: "reading",
          text: "Làm trọn 16 câu Part 6 của ETS 2027 — Test 01 (4 đoạn ngắn, bật Chấm ngay)",
          btn: "📄 Part 6 ETS 2027 T01",
          act: { type: "deck", id: "ets2027_t01", parts: [6], exam: false }
        }
      ]
    },
    {
      day: 17,
      date: "2027-01-17",
      phase: 2,
      title: "Chạm ngõ Part 3 — Hội thoại công sở (Đục lỗ Trung bình)",
      targetTime: "70–85 phút",
      tip: "Lần đầu nghe Part 3 đừng cố dịch hết cả đoạn thoại! Hãy luyện mắt đọc trước 3 câu hỏi, gạch nhẩm từ khóa (ai / ở đâu / vấn đề gì / làm gì tiếp theo).",
      tasks: [
        {
          id: "d17_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 17 (chú ý từ vựng bối cảnh văn phòng & đặt lịch)",
          btn: "📘 Học 15 từ Ngày 17",
          act: { type: "ets2027_vocab", day: 17 }
        },
        {
          id: "d17_2",
          kind: "cheat",
          text: "Đọc mẹo Part 3: quy tắc 3 bước đọc trước câu hỏi và bắt câu trả lời theo thứ tự",
          btn: "📌 Mẹo Part 3",
          act: { type: "cheat" }
        },
        {
          id: "d17_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 3 Test 01 (0.85x · luyện 5–6 đoạn hội thoại đầu)",
          btn: "🧩 Đục lỗ P3 T01",
          act: { type: "lc", test: 1, part: 3, mode: "cloze", diff: "medium", rate: 0.85 }
        },
        {
          id: "d17_4",
          kind: "reading",
          text: "Làm trọn 16 câu Part 6 của ETS 2027 — Test 02 (bật Chấm ngay)",
          btn: "📄 Part 6 ETS 2027 T02",
          act: { type: "deck", id: "ets2027_t02", parts: [6], exam: false }
        }
      ]
    },
    {
      day: 18,
      date: "2027-01-18",
      phase: 2,
      title: "Chép thoại Part 3 T01 & Combo Part 5 + Part 6 Test 05",
      targetTime: "75–85 phút",
      tip: "Khi kết hợp làm liền Part 5 + Part 6 (46 câu), hãy giữ nhịp đều: câu ngữ pháp rõ ràng làm nhanh trong 20 giây để dành thời gian đọc câu điền đoạn ở Part 6.",
      tasks: [
        {
          id: "d18_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 18 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 18",
          act: { type: "ets2027_vocab", day: 18 }
        },
        {
          id: "d18_2",
          kind: "dictation",
          text: "Nghe chép từng lượt thoại Part 3 Test 01 (0.85x · luyện 15–20 lượt thoại tiêu biểu)",
          btn: "✍️ Chép thoại P3 T01",
          act: { type: "lc", test: 1, part: 3, mode: "sentence", diff: "medium", rate: 0.85 }
        },
        {
          id: "d18_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 2 Test 05 ở tốc độ thi thật 1.0x",
          btn: "🧩 Đục lỗ P2 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 2, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d18_4",
          kind: "reading",
          text: "Làm trọn combo 46 câu Part 5 + Part 6 của ETS 2027 — Test 05",
          btn: "📄 P5+P6 ETS 2027 T05",
          act: { type: "deck", id: "ets2027_t05", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 19,
      date: "2027-01-19",
      phase: 2,
      title: "Làm đề Part 3 Test 01 & Chép Part 2 Test 05 tốc độ 1.0x",
      targetTime: "75–85 phút",
      tip: "Lần đầu làm trọn 39 câu Part 3 có thể hơi đuối ở 3 đoạn cuối — hoàn toàn bình thường! Nhớ đọc kỹ phần Script & Giải thích để nhận ra cách đề paraphrase từ khóa.",
      tasks: [
        {
          id: "d19_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 19 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 19",
          act: { type: "ets2027_vocab", day: 19 }
        },
        {
          id: "d19_2",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 01 (tốc độ 0.85x cho lần đầu quen nhịp 13 đoạn thoại)",
          btn: "🎧 Đề P3 T01",
          act: { type: "lc", test: 1, part: 3, mode: "test", diff: "medium", rate: 0.85 }
        },
        {
          id: "d19_3",
          kind: "dictation",
          text: "Nghe chép câu Part 2 Test 05 ở tốc độ thật 1.0x (15 câu đầu)",
          btn: "✍️ Chép câu P2 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 2, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d19_4",
          kind: "review",
          text: "Mở Sổ lỗi rà lại các câu sai ở Part 5 + Part 6 Test 05",
          btn: "📒 Rà Sổ lỗi P5–6",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 20,
      date: "2027-01-20",
      phase: 2,
      title: "Lần đầu chạm Part 7 — Đọc hiểu đoạn đơn ngắn (Test 01)",
      targetTime: "75–85 phút",
      tip: "Bí quyết Part 7 cho người mức 350–400đ: KHÔNG đọc từ đầu đến cuối bài rồi mới xem câu hỏi! Hãy đọc câu hỏi trước, tìm tên riêng / ngày giờ / con số rồi quét ngược vào bài.",
      tasks: [
        {
          id: "d20_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 20 (cán mốc 300 từ vựng TOEIC!)",
          btn: "📘 Học 15 từ Ngày 20",
          act: { type: "ets2027_vocab", day: 20 }
        },
        {
          id: "d20_2",
          kind: "cheat",
          text: "Đọc kỹ chiến thuật Skim & Scan Part 7 và các cặp từ Paraphrase hay gặp nhất",
          btn: "📌 Chiến thuật Part 7",
          act: { type: "cheat" }
        },
        {
          id: "d20_3",
          kind: "listening",
          text: "Làm đề kiểm tra Part 2 Test 05 ở tốc độ chuẩn 1.0x (25 câu)",
          btn: "🎧 Đề P2 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 2, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d20_4",
          kind: "reading",
          text: "Làm nhẹ nhàng 5 đoạn đơn đầu tiên của Part 7 ETS 2027 — Test 01 (Q147–160, bật Chấm ngay)",
          btn: "📄 Part 7 đơn T01",
          act: { type: "deck", id: "ets2027_t01", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 21,
      date: "2027-01-21",
      phase: 2,
      title: "Tổng kết Tuần 3 — Đục lỗ Part 3 T02 & Dọn Sổ lỗi",
      targetTime: "65–75 phút",
      tip: "Bạn đã mở khóa thêm Part 3, Part 6 và Part 7 trong Tuần 3! Hôm nay dành thời gian củng cố những lỗi sai để sang Tuần 4 tăng tốc mượt hơn.",
      tasks: [
        {
          id: "d21_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 21 (ôn thêm các từ đang gắn sao)",
          btn: "📘 Học 15 từ Ngày 21",
          act: { type: "ets2027_vocab", day: 21 }
        },
        {
          id: "d21_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 3 Test 02 (0.85x · luyện 6–7 đoạn đầu)",
          btn: "🧩 Đục lỗ P3 T02",
          act: { type: "lc", test: 2, part: 3, mode: "cloze", diff: "medium", rate: 0.85 }
        },
        {
          id: "d21_3",
          kind: "review",
          text: "Xem Biểu đồ Phân tích Sổ lỗi để theo dõi tỷ lệ đúng từng dạng câu Part 5–6",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d21_4",
          kind: "review",
          text: "Làm lại toàn bộ câu sai trong Tuần 3 bằng chế độ Luyện lại Sổ lỗi",
          btn: "🔁 Làm lại câu sai",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 22,
      date: "2027-01-22",
      phase: 2,
      title: "Nâng tốc Part 3 Test 02 lên 1.0x & Luyện Part 6 Test 03",
      targetTime: "75–85 phút",
      tip: "Đây là lần đầu bạn làm đề Part 3 ở tốc độ thi thật 1.0x! Nếu lỡ mất 1 câu, tuyệt đối KHÔNG đứng hình suy nghĩ — bỏ qua ngay để kịp đọc câu hỏi cho đoạn tiếp theo.",
      tasks: [
        {
          id: "d22_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 22 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 22",
          act: { type: "ets2027_vocab", day: 22 }
        },
        {
          id: "d22_2",
          kind: "dictation",
          text: "Nghe chép thoại Part 3 Test 02 (0.85x · chọn 15 lượt thoại hay bỏ sót chi tiết)",
          btn: "✍️ Chép thoại P3 T02",
          act: { type: "lc", test: 2, part: 3, mode: "sentence", diff: "medium", rate: 0.85 }
        },
        {
          id: "d22_3",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 02 ở tốc độ thi thật 1.0x",
          btn: "🎧 Đề P3 T02 (1.0x)",
          act: { type: "lc", test: 2, part: 3, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d22_4",
          kind: "reading",
          text: "Làm trọn 16 câu Part 6 của ETS 2027 — Test 03 (chú ý liên kết thì và đại từ)",
          btn: "📄 Part 6 ETS 2027 T03",
          act: { type: "deck", id: "ets2027_t03", parts: [6], exam: false }
        }
      ]
    },
    {
      day: 23,
      date: "2027-01-23",
      phase: 2,
      title: "Part 1–2 Test 06 tốc độ thật & Combo Part 5+6 Test 06",
      targetTime: "75–85 phút",
      tip: "Trong Part 5+6, các từ nối chuyển đoạn như However, Therefore, Moreover, For example là chìa khóa vàng để giải nhanh câu điền câu của Part 6.",
      tasks: [
        {
          id: "d23_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 23 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 23",
          act: { type: "ets2027_vocab", day: 23 }
        },
        {
          id: "d23_2",
          kind: "listening",
          text: "Làm đề Part 1 Test 06 ở tốc độ chuẩn 1.0x (mục tiêu 5–6/6 câu)",
          btn: "🎧 Đề P1 T06 (1.0x)",
          act: { type: "lc", test: 6, part: 1, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d23_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 2 Test 06 ở tốc độ 1.0x",
          btn: "🧩 Đục lỗ P2 T06 (1.0x)",
          act: { type: "lc", test: 6, part: 2, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d23_4",
          kind: "reading",
          text: "Làm trọn 46 câu Part 5 + Part 6 của ETS 2027 — Test 06",
          btn: "📄 P5+P6 ETS 2027 T06",
          act: { type: "deck", id: "ets2027_t06", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 24,
      date: "2027-01-24",
      phase: 2,
      title: "Part 3 Test 03 (Đục lỗ + Chép) & Đọc hiểu đoạn đơn Test 02",
      targetTime: "75–85 phút",
      tip: "Trong Part 7 đoạn đơn, dạng chuỗi tin nhắn (Text message chain) có câu hỏi 'Ý người này muốn nói gì khi viết \"...\"?' — hãy đọc 2 dòng ngay trước và sau câu trích dẫn đó!",
      tasks: [
        {
          id: "d24_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 24 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 24",
          act: { type: "ets2027_vocab", day: 24 }
        },
        {
          id: "d24_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 3 Test 03 (0.85x · luyện 7 đoạn thoại)",
          btn: "🧩 Đục lỗ P3 T03",
          act: { type: "lc", test: 3, part: 3, mode: "cloze", diff: "medium", rate: 0.85 }
        },
        {
          id: "d24_3",
          kind: "dictation",
          text: "Nghe chép thoại Part 3 Test 03 ở tốc độ thật 1.0x (15 lượt thoại)",
          btn: "✍️ Chép thoại P3 T03",
          act: { type: "lc", test: 3, part: 3, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d24_4",
          kind: "reading",
          text: "Làm 6 đoạn đơn đầu của Part 7 ETS 2027 — Test 02 (Q147–164, tập tìm dẫn chứng nhanh)",
          btn: "📄 Part 7 đơn T02",
          act: { type: "deck", id: "ets2027_t02", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 25,
      date: "2027-01-25",
      phase: 2,
      title: "Bứt tốc Part 2 T06 + Part 3 T03 (1.0x) & Part 6 Test 04",
      targetTime: "75–90 phút",
      tip: "Bạn đã đi gần nửa chặng đường 60 ngày! Khi làm Part 3 tốc độ 1.0x, hãy chú ý các câu có bảng biểu/hình ảnh ở 3 đoạn cuối: mắt nhìn cột dữ liệu trước khi băng chạy.",
      tasks: [
        {
          id: "d25_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 25 (đạt 375 từ vựng ETS 2027)",
          btn: "📘 Học 15 từ Ngày 25",
          act: { type: "ets2027_vocab", day: 25 }
        },
        {
          id: "d25_2",
          kind: "listening",
          text: "Làm đề kiểm tra Part 2 Test 06 tốc độ 1.0x (25 câu · mục tiêu ≥18/25)",
          btn: "🎧 Đề P2 T06 (1.0x)",
          act: { type: "lc", test: 6, part: 2, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d25_3",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 03 tốc độ thật 1.0x (mục tiêu ≥22/39)",
          btn: "🎧 Đề P3 T03 (1.0x)",
          act: { type: "lc", test: 3, part: 3, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d25_4",
          kind: "reading",
          text: "Làm trọn 16 câu Part 6 của ETS 2027 — Test 04 (ôn lại các mẫu câu điền đoạn)",
          btn: "📄 Part 6 ETS 2027 T04",
          act: { type: "deck", id: "ets2027_t04", parts: [6], exam: false }
        }
      ]
    },
    {
      day: 26,
      date: "2027-01-26",
      phase: 2,
      title: "Hội thoại 3 người Part 3 T04 & Đổi gió Part 5+6 ETS 2026 T02",
      targetTime: "75–85 phút",
      tip: "Gặp đoạn hội thoại 3 người trong Part 3, chỉ cần phân biệt giọng nam vs nữ theo đúng câu hỏi ('What does the woman suggest?') là loại được ngay thông tin nhiễu.",
      tasks: [
        {
          id: "d26_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 26 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 26",
          act: { type: "ets2027_vocab", day: 26 }
        },
        {
          id: "d26_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 3 Test 04 ở tốc độ chuẩn 1.0x",
          btn: "🧩 Đục lỗ P3 T04 (1.0x)",
          act: { type: "lc", test: 4, part: 3, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d26_3",
          kind: "dictation",
          text: "Nghe chép 15 lượt thoại tiêu biểu Part 3 Test 04 (tốc độ 1.0x)",
          btn: "✍️ Chép thoại P3 T04",
          act: { type: "lc", test: 4, part: 3, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d26_4",
          kind: "reading",
          text: "Làm 46 câu Part 5 + Part 6 của ETS 2026 — Test 02 để mở rộng dạng đề",
          btn: "📄 P5+P6 ETS 2026 T02",
          act: { type: "deck", id: "ets2026_t02", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 27,
      date: "2027-01-27",
      phase: 2,
      title: "Làm đề Part 3 T04 & Chinh phục toàn bộ đoạn đơn Part 7 T03",
      targetTime: "75–90 phút",
      tip: "Trong Part 7, câu hỏi NOT ('Which is NOT mentioned?') hãy để làm cuối cùng của đoạn đó — vì khi làm 2–3 câu trước, bạn đã đọc gần hết thông tin của đoạn rồi!",
      tasks: [
        {
          id: "d27_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 27 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 27",
          act: { type: "ets2027_vocab", day: 27 }
        },
        {
          id: "d27_2",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 04 tốc độ 1.0x (đọc kỹ giải thích các câu có đồ thị)",
          btn: "🎧 Đề P3 T04 (1.0x)",
          act: { type: "lc", test: 4, part: 3, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d27_3",
          kind: "reading",
          text: "Làm trọn nhóm đoạn đơn Part 7 ETS 2027 — Test 03 (Q147–175 · 10 đoạn đơn)",
          btn: "📄 Part 7 đơn T03",
          act: { type: "deck", id: "ets2027_t03", parts: [7], exam: false }
        },
        {
          id: "d27_4",
          kind: "review",
          text: "Xem nhanh danh sách câu sai Part 7 trong Sổ lỗi để ghi chú các cặp từ paraphrase",
          btn: "📒 Xem Sổ lỗi",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 28,
      date: "2027-01-28",
      phase: 2,
      title: "Tổng kết Tuần 4 — Đục lỗ Part 3 T05 & Quét sạch Sổ lỗi",
      targetTime: "65–80 phút",
      tip: "Cuối Tuần 4: hãy kiểm tra xem điểm yếu lớn nhất của bạn lúc này là Từ vựng, Ngữ pháp hay Đọc hiểu để ưu tiên tập trung đúng chỗ ở Chặng 3.",
      tasks: [
        {
          id: "d28_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 28 (cán mốc 420 từ vựng!)",
          btn: "📘 Học 15 từ Ngày 28",
          act: { type: "ets2027_vocab", day: 28 }
        },
        {
          id: "d28_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 3 Test 05 ở tốc độ 1.0x",
          btn: "🧩 Đục lỗ P3 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 3, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d28_3",
          kind: "review",
          text: "Mở Biểu đồ Phân tích Sổ lỗi kiểm tra tiến độ cải thiện từng nhóm câu",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d28_4",
          kind: "review",
          text: "Làm lại toàn bộ câu sai trong Tuần 4 để không mang lỗ hổng sang Chặng 3",
          btn: "🔁 Làm lại câu sai",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 29,
      date: "2027-01-29",
      phase: 2,
      title: "Hội thoại kèm biểu đồ Part 3 T05 & Combo Part 5+6 Test 07",
      targetTime: "75–85 phút",
      tip: "Với câu có biểu đồ (Graphic question) ở Part 3, thông tin người nói đọc ra thường nằm ở cột A, còn đáp án lại nằm ở cột B cùng hàng — nhớ đối chiếu ngang thật kỹ!",
      tasks: [
        {
          id: "d29_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 29 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 29",
          act: { type: "ets2027_vocab", day: 29 }
        },
        {
          id: "d29_2",
          kind: "dictation",
          text: "Nghe chép thoại Part 3 Test 05 (1.0x · tập trung 3 đoạn cuối có hình/bảng biểu)",
          btn: "✍️ Chép thoại P3 T05",
          act: { type: "lc", test: 5, part: 3, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d29_3",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 05 tốc độ thật 1.0x",
          btn: "🎧 Đề P3 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 3, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d29_4",
          kind: "reading",
          text: "Làm trọn 46 câu Part 5 + Part 6 của ETS 2027 — Test 07",
          btn: "📄 P5+P6 ETS 2027 T07",
          act: { type: "deck", id: "ets2027_t07", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 30,
      date: "2027-01-30",
      phase: 2,
      title: "Checkpoint Nửa chặng đường (Ngày 30/60) — Vượt mốc 450+!",
      targetTime: "80–90 phút",
      tip: "Tuyệt vời! Bạn đã đi đúng 50% hành trình 60 ngày với 450 từ vựng và phản xạ nghe tốc độ thật 1.0x. Hôm nay tự kiểm chứng Part 3 T06 & đoạn đơn Part 7 T04!",
      tasks: [
        {
          id: "d30_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 30 (chạm mốc 450 từ — nửa chặng đường!)",
          btn: "📘 Học 15 từ Ngày 30",
          act: { type: "ets2027_vocab", day: 30 }
        },
        {
          id: "d30_2",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 06 tốc độ thật 1.0x (mục tiêu ≥25/39)",
          btn: "🎧 Checkpoint P3 T06",
          act: { type: "lc", test: 6, part: 3, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d30_3",
          kind: "reading",
          text: "Làm trọn 10 đoạn đơn Part 7 ETS 2027 — Test 04 (Q147–175)",
          btn: "📄 Checkpoint P7 đơn T04",
          act: { type: "deck", id: "ets2027_t04", parts: [7], exam: false }
        },
        {
          id: "d30_4",
          kind: "review",
          text: "Làm lại câu sai và xem nhanh bảng Công thức chuẩn bị bước vào Chặng 3",
          btn: "🔁 Chốt Sổ lỗi Chặng 2",
          act: { type: "mistake", tab: "retry" }
        },
        {
          id: "d30_5",
          kind: "cheat",
          text: "Rà lại toàn bộ bảng Công thức để sẵn sàng bứt phá Part 4 & đoạn đa văn bản Part 7",
          btn: "📌 Ôn Công thức 450+",
          act: { type: "cheat" }
        }
      ]
    },

    // ===================== CHẶNG 3: NGÀY 31 – 45 (450 -> 550+) =====================
    {
      day: 31,
      date: "2027-01-31",
      phase: 3,
      title: "Mở màn Chặng 3: Chạm ngõ Part 4 & Đoạn đôi/ba Part 7 T01",
      targetTime: "75–90 phút",
      tip: "Part 4 chỉ có 1 người nói liên tục nên rất dễ trôi ý nếu mất tập trung. 2 câu đầu tiên gần như luôn chứa đáp án cho câu hỏi số 1 (ai nói / chủ đề gì / ở đâu)!",
      tasks: [
        {
          id: "d31_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 31 (chốt tròn tháng 1 kiên trì!)",
          btn: "📘 Học 15 từ Ngày 31",
          act: { type: "ets2027_vocab", day: 31 }
        },
        {
          id: "d31_2",
          kind: "cheat",
          text: "Đọc chiến thuật Part 4: nhận diện 10 dạng bài nói & cách đọc trước câu hỏi",
          btn: "📌 Mẹo Part 4",
          act: { type: "cheat" }
        },
        {
          id: "d31_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 4 Test 04 (1.0x · 10 bài nói ngắn)",
          btn: "🧩 Đục lỗ P4 T04",
          act: { type: "lc", test: 4, part: 4, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d31_4",
          kind: "reading",
          text: "Hoàn thành nốt phần đoạn đôi & đoạn ba Part 7 ETS 2027 — Test 01 (Q176–200)",
          btn: "📄 P7 Đoạn đôi/ba T01",
          act: { type: "deck", id: "ets2027_t01", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 32,
      date: "2027-02-01",
      phase: 3,
      title: "Chào tháng 2: Chép bài nói Part 4 T04 & Đoạn đôi/ba Test 02",
      targetTime: "75–90 phút",
      tip: "Trong đoạn đôi/ba Part 7, câu hỏi liên kết (Cross-reference) bắt buộc bạn nối 1 dữ kiện ở Văn bản 1 (ví dụ: tên gói dịch vụ hoặc ngày đặt) với bảng giá/lịch ở Văn bản 2!",
      tasks: [
        {
          id: "d32_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 32 (bắt đầu tháng 2 bứt phá!)",
          btn: "📘 Học 15 từ Ngày 32",
          act: { type: "ets2027_vocab", day: 32 }
        },
        {
          id: "d32_2",
          kind: "dictation",
          text: "Nghe chép câu Part 4 Test 04 (1.0x · chép 15–20 câu mở đầu & kết bài nói)",
          btn: "✍️ Chép câu P4 T04",
          act: { type: "lc", test: 4, part: 4, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d32_3",
          kind: "listening",
          text: "Làm trọn 30 câu Part 4 Test 04 ở tốc độ chuẩn 1.0x",
          btn: "🎧 Đề P4 T04 (1.0x)",
          act: { type: "lc", test: 4, part: 4, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d32_4",
          kind: "reading",
          text: "Làm phần đoạn đôi/ba & câu điền câu [1]–[4] của Part 7 ETS 2027 — Test 02 (Q165–200)",
          btn: "📄 P7 Đoạn đôi/ba T02",
          act: { type: "deck", id: "ets2027_t02", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 33,
      date: "2027-02-02",
      phase: 3,
      title: "Nâng độ khó Nghe đục lỗ (55%) Part 3 T06 & Part 5+6 Test 08",
      targetTime: "75–90 phút",
      tip: "Từ hôm nay nâng dần Nghe đục lỗ lên mức Khó (ẩn ~55% từ khóa) để ép tai phải nghe được cả danh từ, động từ phụ lẫn giới từ trong luồng nói nhanh.",
      tasks: [
        {
          id: "d33_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 33 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 33",
          act: { type: "ets2027_vocab", day: 33 }
        },
        {
          id: "d33_2",
          kind: "dictation",
          text: "Thử thách Nghe đục lỗ mức Khó Part 3 Test 06 (1.0x · 5–6 đoạn khó nhất)",
          btn: "🧩 Đục lỗ Khó P3 T06",
          act: { type: "lc", test: 6, part: 3, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d33_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 4 Test 05 (1.0x · tập bắt cấu trúc tin nhắn thoại)",
          btn: "🧩 Đục lỗ P4 T05",
          act: { type: "lc", test: 5, part: 4, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d33_4",
          kind: "reading",
          text: "Làm trọn 46 câu Part 5 + Part 6 của ETS 2027 — Test 08 (cố gắng làm gọn trong 22 phút)",
          btn: "📄 P5+P6 ETS 2027 T08",
          act: { type: "deck", id: "ets2027_t08", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 34,
      date: "2027-02-03",
      phase: 3,
      title: "Chép & Làm đề Part 4 T05 + Bứt phá đoạn ba Part 7 Test 03",
      targetTime: "80–90 phút",
      tip: "Đoạn ba (Triple passages Q186–200) trông dài nhưng mỗi câu hỏi thường chỉ nằm trong 1 đoạn cụ thể (chỉ 1–2 câu cần ghép 2 đoạn). Cứ bình tĩnh khoanh vùng!",
      tasks: [
        {
          id: "d34_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 34 (vượt mốc 500 từ vựng ETS 2027!)",
          btn: "📘 Học 15 từ Ngày 34",
          act: { type: "ets2027_vocab", day: 34 }
        },
        {
          id: "d34_2",
          kind: "dictation",
          text: "Nghe chép câu Part 4 Test 05 (1.0x · luyện 15 câu có con số, ngày giờ & yêu cầu hành động)",
          btn: "✍️ Chép câu P4 T05",
          act: { type: "lc", test: 5, part: 4, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d34_3",
          kind: "listening",
          text: "Làm trọn 30 câu Part 4 Test 05 tốc độ thật 1.0x (mục tiêu ≥19/30)",
          btn: "🎧 Đề P4 T05 (1.0x)",
          act: { type: "lc", test: 5, part: 4, mode: "test", diff: "medium", rate: 1 }
        },
        {
          id: "d34_4",
          kind: "reading",
          text: "Hoàn thành phần đoạn đôi & đoạn ba Part 7 ETS 2027 — Test 03 (Q176–200)",
          btn: "📄 P7 Đoạn đôi/ba T03",
          act: { type: "deck", id: "ets2027_t03", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 35,
      date: "2027-02-04",
      phase: 3,
      title: "Tổng kết Tuần 5 — Part 2–3 Test 07 & Vá dứt điểm nhóm câu yếu",
      targetTime: "70–85 phút",
      tip: "Cuối Tuần 5 hãy chú ý các câu sai lặp lại ở Part 6–7: thường do đọc thiếu từ phủ định (not, except, rarely) hoặc nhầm tên người gửi với người nhận trong email.",
      tasks: [
        {
          id: "d35_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 35 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 35",
          act: { type: "ets2027_vocab", day: 35 }
        },
        {
          id: "d35_2",
          kind: "listening",
          text: "Làm trọn 25 câu Part 2 Test 07 tốc độ 1.0x (giữ phong độ ≥19/25)",
          btn: "🎧 Đề P2 T07 (1.0x)",
          act: { type: "lc", test: 7, part: 2, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d35_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 3 Test 07 (1.0x · luyện 6 đoạn hội thoại)",
          btn: "🧩 Đục lỗ Khó P3 T07",
          act: { type: "lc", test: 7, part: 3, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d35_4",
          kind: "review",
          text: "Xem Biểu đồ Phân tích Sổ lỗi & chọn đúng nhóm câu yếu nhất để luyện lại",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d35_5",
          kind: "review",
          text: "Làm lại toàn bộ câu sai Tuần 5 trong Sổ lỗi",
          btn: "🔁 Dọn Sổ lỗi Tuần 5",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 36,
      date: "2027-02-05",
      phase: 3,
      title: "Part 3 Test 07 tốc độ thật & Hoàn tất Part 7 Test 04",
      targetTime: "80–90 phút",
      tip: "Trong câu điền câu [1]–[4] của Part 7, hãy tìm từ nối hoặc đại từ trong câu cần điền (this, these, such a, however, in addition) để khớp ngay với câu đứng ngay trước nó!",
      tasks: [
        {
          id: "d36_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 36 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 36",
          act: { type: "ets2027_vocab", day: 36 }
        },
        {
          id: "d36_2",
          kind: "dictation",
          text: "Nghe chép thoại Part 3 Test 07 (1.0x · 15 lượt thoại chứa câu hỏi suy luận)",
          btn: "✍️ Chép thoại P3 T07",
          act: { type: "lc", test: 7, part: 3, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d36_3",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 07 tốc độ thật 1.0x (mục tiêu ≥26/39)",
          btn: "🎧 Đề P3 T07 (1.0x)",
          act: { type: "lc", test: 7, part: 3, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d36_4",
          kind: "reading",
          text: "Làm nốt phần đoạn đôi & đoạn ba Part 7 ETS 2027 — Test 04 (Q176–200)",
          btn: "📄 P7 Đoạn đôi/ba T04",
          act: { type: "deck", id: "ets2027_t04", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 37,
      date: "2027-02-06",
      phase: 3,
      title: "Part 4 T06 (Quảng cáo & Hướng dẫn) + Combo Part 5+6 Test 09",
      targetTime: "75–90 phút",
      tip: "Trong Part 4 dạng Quảng cáo (Advertisement) và Tour du lịch, câu hỏi cuối cùng rất hay hỏi 'Người nghe được yêu cầu làm gì tiếp theo?' — hãy nghe thật kỹ câu chốt cuối đoạn!",
      tasks: [
        {
          id: "d37_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 37 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 37",
          act: { type: "ets2027_vocab", day: 37 }
        },
        {
          id: "d37_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Trung bình Part 4 Test 06 (1.0x · 10 bài nói)",
          btn: "🧩 Đục lỗ P4 T06",
          act: { type: "lc", test: 6, part: 4, mode: "cloze", diff: "medium", rate: 1 }
        },
        {
          id: "d37_3",
          kind: "dictation",
          text: "Nghe chép câu Part 4 Test 06 (1.0x · tập trung 15 câu kết thúc & lời kêu gọi)",
          btn: "✍️ Chép câu P4 T06",
          act: { type: "lc", test: 6, part: 4, mode: "sentence", diff: "medium", rate: 1 }
        },
        {
          id: "d37_4",
          kind: "reading",
          text: "Làm trọn 46 câu Part 5 + Part 6 của ETS 2027 — Test 09 (mục tiêu ≥34/46)",
          btn: "📄 P5+P6 ETS 2027 T09",
          act: { type: "deck", id: "ets2027_t09", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 38,
      date: "2027-02-07",
      phase: 3,
      title: "Rèn sức bền: Trọn 54 câu Part 7 Test 05 & Đề Part 4 Test 06",
      targetTime: "85–95 phút",
      tip: "Hôm nay lần đầu bạn chạy trọn 54 câu Part 7 (Q147–200) trong 1 buổi! Hãy tự đặt đồng hồ nhẩm khoảng 55 phút để cảm nhận nhịp sức bền đọc hiểu.",
      tasks: [
        {
          id: "d38_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 38 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 38",
          act: { type: "ets2027_vocab", day: 38 }
        },
        {
          id: "d38_2",
          kind: "listening",
          text: "Làm trọn 30 câu Part 4 Test 06 tốc độ thật 1.0x (mục tiêu ≥20/30)",
          btn: "🎧 Đề P4 T06 (1.0x)",
          act: { type: "lc", test: 6, part: 4, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d38_3",
          kind: "reading",
          text: "Chiến trọn 54 câu Part 7 của ETS 2027 — Test 05 (đoạn đơn → đoạn đôi → đoạn ba)",
          btn: "📄 Full Part 7 T05",
          act: { type: "deck", id: "ets2027_t05", parts: [7], exam: false }
        },
        {
          id: "d38_4",
          kind: "review",
          text: "Rà danh sách câu sai Part 7 Test 05 trong Sổ lỗi và ghi nhớ từ đồng nghĩa",
          btn: "📒 Xem lỗi Part 7",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 39,
      date: "2027-02-08",
      phase: 3,
      title: "Nghe đục lỗ Khó Part 4 T07 & Combo Part 5+6 Test 10",
      targetTime: "75–90 phút",
      tip: "Bạn đã hoàn thành toàn bộ Part 5 + Part 6 của 10 đề ETS 2027 khi xong buổi hôm nay! Hãy kiểm tra tốc độ làm 46 câu này — mục tiêu lý tưởng là 18–20 phút.",
      tasks: [
        {
          id: "d39_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 39 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 39",
          act: { type: "ets2027_vocab", day: 39 }
        },
        {
          id: "d39_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó (55%) Part 4 Test 07 tốc độ 1.0x",
          btn: "🧩 Đục lỗ Khó P4 T07",
          act: { type: "lc", test: 7, part: 4, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d39_3",
          kind: "dictation",
          text: "Nghe chép 15 câu chứa bẫy paraphrase trong Part 4 Test 07 (1.0x)",
          btn: "✍️ Chép câu P4 T07",
          act: { type: "lc", test: 7, part: 4, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d39_4",
          kind: "reading",
          text: "Làm trọn 46 câu Part 5 + Part 6 của ETS 2027 — Test 10 (chốt trọn bộ P5–6 2027)",
          btn: "📄 P5+P6 ETS 2027 T10",
          act: { type: "deck", id: "ets2027_t10", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 40,
      date: "2027-02-09",
      phase: 3,
      title: "Cán mốc 600 từ vựng! Đề Part 4 T07 & Full Part 7 Test 06",
      targetTime: "85–95 phút",
      tip: "600 từ vựng cốt lõi đã nằm trong đầu bạn! Khi gặp câu hỏi suy luận ('What is implied about...?') ở Part 7, đừng suy diễn ngoài bài — mọi đáp án đều có câu tương đương ngay trong văn bản.",
      tasks: [
        {
          id: "d40_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 40 (chạm mốc 600 từ vựng TOEIC!)",
          btn: "📘 Học 15 từ Ngày 40",
          act: { type: "ets2027_vocab", day: 40 }
        },
        {
          id: "d40_2",
          kind: "listening",
          text: "Làm trọn 30 câu Part 4 Test 07 tốc độ thật 1.0x (mục tiêu ≥21/30)",
          btn: "🎧 Đề P4 T07 (1.0x)",
          act: { type: "lc", test: 7, part: 4, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d40_3",
          kind: "reading",
          text: "Chiến trọn 54 câu Part 7 của ETS 2027 — Test 06 (rèn tốc độ đoạn đôi & đoạn ba)",
          btn: "📄 Full Part 7 T06",
          act: { type: "deck", id: "ets2027_t06", parts: [7], exam: false }
        },
        {
          id: "d40_4",
          kind: "review",
          text: "Làm lại nhanh 15–20 câu sai gần nhất trong Sổ lỗi",
          btn: "🔁 Luyện lại Sổ lỗi",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 41,
      date: "2027-02-10",
      phase: 3,
      title: "Tăng tốc Part 3 T08 (Mức Khó) & Ép nhịp Part 5+6 ETS 2026 T03",
      targetTime: "75–90 phút",
      tip: "Để kịp giờ đọc Part 7 trong phòng thi thật, Part 5+6 (46 câu) cần hoàn thành trong tối đa 20 phút. Hôm nay tự canh đồng hồ khi làm ETS 2026 T03 nhé!",
      tasks: [
        {
          id: "d41_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 41 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 41",
          act: { type: "ets2027_vocab", day: 41 }
        },
        {
          id: "d41_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 3 Test 08 ở tốc độ 1.0x",
          btn: "🧩 Đục lỗ Khó P3 T08",
          act: { type: "lc", test: 8, part: 3, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d41_3",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 08 tốc độ 1.0x (mục tiêu ≥28/39)",
          btn: "🎧 Đề P3 T08 (1.0x)",
          act: { type: "lc", test: 8, part: 3, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d41_4",
          kind: "reading",
          text: "Ép tốc độ 46 câu Part 5 + Part 6 bộ ETS 2026 — Test 03 (phấn đấu ≤20 phút)",
          btn: "📄 P5+P6 ETS 2026 T03",
          act: { type: "deck", id: "ets2026_t03", parts: [5, 6], exam: false }
        }
      ]
    },
    {
      day: 42,
      date: "2027-02-11",
      phase: 3,
      title: "Tổng kết Tuần 6 — Part 4 Test 08 & Phân tích sâu Sổ lỗi",
      targetTime: "75–85 phút",
      tip: "Chỉ còn 3 ngày nữa là bước vào Chặng 4 (Tổng duyệt Full Test 200 câu)! Hãy nhìn kỹ biểu đồ Sổ lỗi để xử lý triệt để 2 nhóm câu sai nhiều nhất.",
      tasks: [
        {
          id: "d42_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 42 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 42",
          act: { type: "ets2027_vocab", day: 42 }
        },
        {
          id: "d42_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 4 Test 08 ở tốc độ 1.0x",
          btn: "🧩 Đục lỗ Khó P4 T08",
          act: { type: "lc", test: 8, part: 4, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d42_3",
          kind: "listening",
          text: "Làm trọn 30 câu Part 4 Test 08 tốc độ 1.0x (mục tiêu ≥21/30)",
          btn: "🎧 Đề P4 T08 (1.0x)",
          act: { type: "lc", test: 8, part: 4, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d42_4",
          kind: "review",
          text: "Mở Phân tích Sổ lỗi & kiểm tra 2 nhóm kỹ năng còn yếu nhất",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d42_5",
          kind: "review",
          text: "Làm lại toàn bộ câu sai trong Tuần 6",
          btn: "🔁 Làm lại câu sai",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 43,
      date: "2027-02-12",
      phase: 3,
      title: "Chép bài nói khó Part 4 T08 & Chiến trọn Part 7 Test 07",
      targetTime: "85–95 phút",
      tip: "Trong Part 7 có câu hỏi từ đồng nghĩa ('closest in meaning to...'): luôn thay từng đáp án ngược lại vào câu gốc để kiểm tra ngữ cảnh thay vì chọn nghĩa quen thuộc nhất!",
      tasks: [
        {
          id: "d43_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 43 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 43",
          act: { type: "ets2027_vocab", day: 43 }
        },
        {
          id: "d43_2",
          kind: "dictation",
          text: "Nghe chép 15 câu tốc độ cao trong Part 4 Test 08 (1.0x)",
          btn: "✍️ Chép câu P4 T08",
          act: { type: "lc", test: 8, part: 4, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d43_3",
          kind: "listening",
          text: "Khởi động phản xạ tranh Part 1 Test 09 tốc độ 1.0x (6 tranh · mục tiêu 6/6)",
          btn: "🎧 Đề P1 T09 (1.0x)",
          act: { type: "lc", test: 9, part: 1, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d43_4",
          kind: "reading",
          text: "Chiến trọn 54 câu Part 7 của ETS 2027 — Test 07 (chú ý câu từ vựng đồng nghĩa & suy luận)",
          btn: "📄 Full Part 7 T07",
          act: { type: "deck", id: "ets2027_t07", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 44,
      date: "2027-02-13",
      phase: 3,
      title: "Chinh phục Part 3 Test 09 & Full Part 7 Test 08",
      targetTime: "85–95 phút",
      tip: "Bạn đã quen sức bền đọc 54 câu Part 7! Nếu câu nào tốn quá 90 giây vẫn chưa thấy dẫn chứng, hãy đánh dấu chọn phương án hợp lý nhất rồi đi tiếp để không mất điểm ở đoạn sau.",
      tasks: [
        {
          id: "d44_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 44 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 44",
          act: { type: "ets2027_vocab", day: 44 }
        },
        {
          id: "d44_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 3 Test 09 (1.0x · luyện 5 đoạn khó nhất)",
          btn: "🧩 Đục lỗ Khó P3 T09",
          act: { type: "lc", test: 9, part: 3, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d44_3",
          kind: "listening",
          text: "Làm trọn 39 câu Part 3 Test 09 tốc độ thật 1.0x (mục tiêu ≥28/39)",
          btn: "🎧 Đề P3 T09 (1.0x)",
          act: { type: "lc", test: 9, part: 3, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d44_4",
          kind: "reading",
          text: "Chiến trọn 54 câu Part 7 của ETS 2027 — Test 08 (cố gắng hoàn thành dưới 55 phút)",
          btn: "📄 Full Part 7 T08",
          act: { type: "deck", id: "ets2027_t08", parts: [7], exam: false }
        }
      ]
    },
    {
      day: 45,
      date: "2027-02-14",
      phase: 3,
      title: "Checkpoint Chặng 3 — Chạm ngưỡng 550+ & Chuẩn bị Tổng duyệt",
      targetTime: "80–90 phút",
      tip: "Chúc mừng hoàn tất Chặng 3 (675 từ vựng, nắm trọn 7 Part)! Từ ngày mai (Chặng 4), bạn sẽ bấm giờ thi thật 75 phút Reading và nghe liền mạch 100 câu Listening.",
      tasks: [
        {
          id: "d45_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 45 (cán mốc 675 từ vựng!)",
          btn: "📘 Học 15 từ Ngày 45",
          act: { type: "ets2027_vocab", day: 45 }
        },
        {
          id: "d45_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 4 Test 09 tốc độ 1.0x",
          btn: "🧩 Đục lỗ Khó P4 T09",
          act: { type: "lc", test: 9, part: 4, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d45_3",
          kind: "listening",
          text: "Làm trọn 30 câu Part 4 Test 09 tốc độ 1.0x (mục tiêu ≥22/30)",
          btn: "🎧 Checkpoint P4 T09",
          act: { type: "lc", test: 9, part: 4, mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d45_4",
          kind: "review",
          text: "Dọn sạch Sổ lỗi Chặng 3 trước khi bước vào 15 ngày Tổng duyệt đề thật",
          btn: "🔁 Dọn Sổ lỗi Chặng 3",
          act: { type: "mistake", tab: "retry" }
        },
        {
          id: "d45_5",
          kind: "cheat",
          text: "Đọc chiến thuật chia 75 phút phòng thi (P5: 10p · P6: 8p · P7 đơn: 27p · P7 đa đoạn: 30p)",
          btn: "📌 Chiến thuật 75 phút",
          act: { type: "cheat" }
        }
      ]
    },

    // ===================== CHẶNG 4: NGÀY 46 – 60 (550 -> 650+) =====================
    {
      day: 46,
      date: "2027-02-15",
      phase: 4,
      title: "Tổng duyệt #1 — Full Listening T06 (100 câu) & Full Reading 2026 T01",
      targetTime: "110–130 phút",
      tip: "Buổi thi thử Full 200 câu đầu tiên! Ngồi thẳng lưng, không dùng từ điển, tuân thủ đúng 45 phút Listening + 75 phút Reading để đo sức bền thật của bản thân.",
      tasks: [
        {
          id: "d46_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 46 (làm nóng não trước giờ thi thử)",
          btn: "📘 Học 15 từ Ngày 46",
          act: { type: "ets2027_vocab", day: 46 }
        },
        {
          id: "d46_2",
          kind: "exam",
          text: "Full Listening Test 06 — 100 câu liền mạch tốc độ 1.0x (~45 phút)",
          btn: "🎧 Full LC Test 06",
          act: { type: "lc", test: 6, part: "all", mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d46_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 01 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T01",
          act: { type: "deck", id: "ets2026_t01", parts: null, exam: true }
        },
        {
          id: "d46_4",
          kind: "review",
          text: "Xem lại danh sách câu sai sau Đề #1 để biết phần nào làm bạn hụt giờ nhất",
          btn: "📒 Rà lỗi Đề #1",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 47,
      date: "2027-02-16",
      phase: 4,
      title: "Chữa sâu Đề #1 + Full Reading ETS 2027 T06 (75 phút)",
      targetTime: "95–110 phút",
      tip: "Bí quyết tăng điểm nhanh nhất ở Chặng 4 không phải làm thật nhiều đề, mà là chữa thật sâu từng đề vừa làm! Chép lại đúng những câu Part 4 bị lỡ ở T06 hôm qua.",
      tasks: [
        {
          id: "d47_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 47 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 47",
          act: { type: "ets2027_vocab", day: 47 }
        },
        {
          id: "d47_2",
          kind: "dictation",
          text: "Chữa tai điểm yếu: Nghe chép các câu khó bạn bỏ lỡ ở Part 4 Test 06 (1.0x)",
          btn: "✍️ Chép sâu P4 T06",
          act: { type: "lc", test: 6, part: 4, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d47_3",
          kind: "exam",
          text: "Full Reading ETS 2027 — Test 06 (100 câu · Bấm giờ 75 phút kiểm tra tiến bộ)",
          btn: "⏱️ Full RC 2027 T06",
          act: { type: "deck", id: "ets2027_t06", parts: null, exam: true }
        },
        {
          id: "d47_4",
          kind: "review",
          text: "Làm lại các câu sai ở cả 2 đề Reading trong Sổ lỗi",
          btn: "🔁 Sửa lỗi Reading",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 48,
      date: "2027-02-17",
      phase: 4,
      title: "Tổng duyệt #2 — Full Listening T07 & Full Reading 2026 T02",
      targetTime: "110–130 phút",
      tip: "Áp dụng ngay rút kinh nghiệm từ Đề #1: trong Listening Part 3–4, luôn tranh thủ lúc máy đọc câu hỏi của đoạn cũ để đọc trước 3 câu hỏi của đoạn mới!",
      tasks: [
        {
          id: "d48_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 48 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 48",
          act: { type: "ets2027_vocab", day: 48 }
        },
        {
          id: "d48_2",
          kind: "exam",
          text: "Full Listening Test 07 — 100 câu liền mạch tốc độ 1.0x (~45 phút)",
          btn: "🎧 Full LC Test 07",
          act: { type: "lc", test: 7, part: "all", mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d48_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 02 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T02",
          act: { type: "deck", id: "ets2026_t02", parts: null, exam: true }
        },
        {
          id: "d48_4",
          kind: "review",
          text: "Mở Biểu đồ Phân tích Sổ lỗi so sánh tỷ lệ đúng sau 2 đề tổng duyệt",
          btn: "📊 So sánh Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        }
      ]
    },
    {
      day: 49,
      date: "2027-02-18",
      phase: 4,
      title: "Chữa sâu Đề #2 + Full Reading ETS 2027 T07 (75 phút)",
      targetTime: "95–110 phút",
      tip: "Nếu bạn vẫn chưa kịp làm hết Q191–200 trong 75 phút, thử chiến thuật làm ngược: P5 (10p) → P6 (8p) → Đoạn ba & đôi trước (30p) rồi mới quay về đoạn đơn (27p)!",
      tasks: [
        {
          id: "d49_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 49 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 49",
          act: { type: "ets2027_vocab", day: 49 }
        },
        {
          id: "d49_2",
          kind: "dictation",
          text: "Chữa bẫy câu hỏi đáp nhanh: Nghe đục lỗ mức Khó Part 2 Test 07 (1.0x)",
          btn: "🧩 Đục lỗ Khó P2 T07",
          act: { type: "lc", test: 7, part: 2, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d49_3",
          kind: "exam",
          text: "Full Reading ETS 2027 — Test 07 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2027 T07",
          act: { type: "deck", id: "ets2027_t07", parts: null, exam: true }
        },
        {
          id: "d49_4",
          kind: "review",
          text: "Làm lại câu sai từ ETS 2027 T07 trong Sổ lỗi",
          btn: "🔁 Làm lại câu sai",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 50,
      date: "2027-02-19",
      phase: 4,
      title: "Ngày 50/60: Tổng duyệt #3 — Full LC T08 & Full RC 2026 T04",
      targetTime: "110–130 phút",
      tip: "Cán mốc 50 ngày và 750 từ vựng! Hôm nay giữ tập trung tuyệt đối suốt 2 tiếng thi thử; mục tiêu tổng số câu đúng đạt từ 125–140/200 câu (~600–650 điểm).",
      tasks: [
        {
          id: "d50_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 50 (chạm mốc 750 từ vựng!)",
          btn: "📘 Học 15 từ Ngày 50",
          act: { type: "ets2027_vocab", day: 50 }
        },
        {
          id: "d50_2",
          kind: "exam",
          text: "Full Listening Test 08 — 100 câu liền mạch tốc độ 1.0x (~45 phút)",
          btn: "🎧 Full LC Test 08",
          act: { type: "lc", test: 8, part: "all", mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d50_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 04 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T04",
          act: { type: "deck", id: "ets2026_t04", parts: null, exam: true }
        },
        {
          id: "d50_4",
          kind: "review",
          text: "Ghi nhận và đọc giải thích mọi câu sai trong Sổ lỗi sau Đề #3",
          btn: "📒 Xem lỗi Đề #3",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 51,
      date: "2027-02-20",
      phase: 4,
      title: "Chữa sâu Đề #3 + Full Reading ETS 2027 T08 (75 phút)",
      targetTime: "95–110 phút",
      tip: "Để ý những câu bạn bị phân vân giữa 2 đáp án rồi chọn sai — ghi lại lý do vì sao đáp án kia là bẫy (sai thì, sai đối tượng, hay thông tin quá hẹp/quá rộng).",
      tasks: [
        {
          id: "d51_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 51 (chỉ còn 4 ngày từ mới!)",
          btn: "📘 Học 15 từ Ngày 51",
          act: { type: "ets2027_vocab", day: 51 }
        },
        {
          id: "d51_2",
          kind: "dictation",
          text: "Chép lại những lượt thoại nói nhanh gây nhầm ở Part 3 Test 08 (1.0x)",
          btn: "✍️ Chép sâu P3 T08",
          act: { type: "lc", test: 8, part: 3, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d51_3",
          kind: "exam",
          text: "Full Reading ETS 2027 — Test 08 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2027 T08",
          act: { type: "deck", id: "ets2027_t08", parts: null, exam: true }
        },
        {
          id: "d51_4",
          kind: "review",
          text: "Làm lại toàn bộ câu sai mới phát sinh trong Sổ lỗi",
          btn: "🔁 Làm lại câu sai",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 52,
      date: "2027-02-21",
      phase: 4,
      title: "Tổng duyệt #4 — Full Listening T09 & Full Reading 2026 T05",
      targetTime: "110–130 phút",
      tip: "Trong Listening, tuyệt đối không để câu sai ở Part 2 ảnh hưởng tinh thần sang Part 3! Hít sâu 2 giây lúc máy đọc hướng dẫn Part 3 để reset sự tập trung.",
      tasks: [
        {
          id: "d52_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 52 (Flashcard + Mini-quiz)",
          btn: "📘 Học 15 từ Ngày 52",
          act: { type: "ets2027_vocab", day: 52 }
        },
        {
          id: "d52_2",
          kind: "exam",
          text: "Full Listening Test 09 — 100 câu liền mạch tốc độ 1.0x (~45 phút)",
          btn: "🎧 Full LC Test 09",
          act: { type: "lc", test: 9, part: "all", mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d52_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 05 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T05",
          act: { type: "deck", id: "ets2026_t05", parts: null, exam: true }
        },
        {
          id: "d52_4",
          kind: "review",
          text: "Xem Biểu đồ Phân tích Sổ lỗi kiểm tra sự ổn định của từng Part",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        }
      ]
    },
    {
      day: 53,
      date: "2027-02-22",
      phase: 4,
      title: "Chữa sâu Đề #4 + Full Reading ETS 2027 T09 (75 phút)",
      targetTime: "95–110 phút",
      tip: "Chỉ còn 1 tuần nữa là hoàn thành trọn vẹn lộ trình 60 ngày! Hãy giữ kỷ luật ngủ đủ giấc và ôn tập đều đặn để não ghi nhớ tối đa.",
      tasks: [
        {
          id: "d53_1",
          kind: "vocab",
          text: "Học 15 từ vựng ETS 2027 Ngày 53 (gần chạm đích 100% từ vựng!)",
          btn: "📘 Học 15 từ Ngày 53",
          act: { type: "ets2027_vocab", day: 53 }
        },
        {
          id: "d53_2",
          kind: "dictation",
          text: "Chép lại những câu nói nhanh bị hụt ý trong Part 4 Test 09 (1.0x)",
          btn: "✍️ Chép sâu P4 T09",
          act: { type: "lc", test: 9, part: 4, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d53_3",
          kind: "exam",
          text: "Full Reading ETS 2027 — Test 09 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2027 T09",
          act: { type: "deck", id: "ets2027_t09", parts: null, exam: true }
        },
        {
          id: "d53_4",
          kind: "review",
          text: "Làm lại câu sai từ ETS 2027 T09 trong Sổ lỗi",
          btn: "🔁 Chữa lỗi RC T09",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 54,
      date: "2027-02-23",
      phase: 4,
      title: "Chốt 100% từ vựng mới (Ngày 54) & Full Reading 2026 T06",
      targetTime: "95–110 phút",
      tip: "Cột mốc cực kỳ đáng tự hào: hôm nay bạn hoàn thành 100% mẻ từ mới của kho từ vựng ETS 2027! 6 ngày cuối sẽ dành trọn để tổng ôn sâu và thi thử chốt điểm.",
      tasks: [
        {
          id: "d54_1",
          kind: "vocab",
          text: "Hoàn thành mẻ từ vựng mới cuối cùng — ETS 2027 Ngày 54 (100% từ mới!)",
          btn: "📘 Chốt từ mới N54",
          act: { type: "ets2027_vocab", day: 54 }
        },
        {
          id: "d54_2",
          kind: "dictation",
          text: "Làm nóng tai cho đề cuối: Nghe đục lỗ mức Khó Part 2 Test 10 (1.0x)",
          btn: "🧩 Đục lỗ Khó P2 T10",
          act: { type: "lc", test: 10, part: 2, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d54_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 06 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T06",
          act: { type: "deck", id: "ets2026_t06", parts: null, exam: true }
        },
        {
          id: "d54_4",
          kind: "review",
          text: "Xem lại các câu sai của ETS 2026 T06 trong Sổ lỗi",
          btn: "📒 Xem Sổ lỗi",
          act: { type: "mistake", tab: "list" }
        }
      ]
    },
    {
      day: 55,
      date: "2027-02-24",
      phase: 4,
      title: "Tổng ôn Từ vựng Đợt 1 + Tổng duyệt #5: Full Bộ ETS 2027 Test 10",
      targetTime: "110–130 phút",
      tip: "Test 10 là đề mới nhất và sát format thi thật nhất trong bộ ETS 2027! Hãy coi đây là kỳ thi thử chính thức để xem năng lực thực chiến của bạn hiện tại.",
      tasks: [
        {
          id: "d55_1",
          kind: "vocab",
          text: "Tổng ôn Từ vựng ETS 2027 — Ngày 55 (lọc ôn các từ chưa thuộc & gắn sao)",
          btn: "📘 Tổng ôn Từ N55",
          act: { type: "ets2027_vocab", day: 55 }
        },
        {
          id: "d55_2",
          kind: "exam",
          text: "Full Listening Test 10 — 100 câu liền mạch tốc độ 1.0x (~45 phút)",
          btn: "🎧 Full LC Test 10",
          act: { type: "lc", test: 10, part: "all", mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d55_3",
          kind: "exam",
          text: "Full Reading ETS 2027 — Test 10 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2027 T10",
          act: { type: "deck", id: "ets2027_t10", parts: null, exam: true }
        },
        {
          id: "d55_4",
          kind: "review",
          text: "Phân tích chi tiết điểm số & nhóm lỗi sau Full Test 10",
          btn: "📊 Phân tích Test 10",
          act: { type: "mistake", tab: "analytics" }
        }
      ]
    },
    {
      day: 56,
      date: "2027-02-25",
      phase: 4,
      title: "Tổng ôn Từ vựng Đợt 2 + Vá lỗ hổng Test 10 & Full RC 2026 T07",
      targetTime: "95–110 phút",
      tip: "Trong 5 ngày cuối, mỗi lần tổng ôn từ vựng hãy ưu tiên làm Quiz Việt → Anh hoặc Flashcard các từ còn hay nhầm nghĩa thay vì đọc lướt những từ đã thuộc lòng.",
      tasks: [
        {
          id: "d56_1",
          kind: "vocab",
          text: "Tổng ôn Từ vựng ETS 2027 — Ngày 56 (Quiz nhanh các từ hay quên)",
          btn: "📘 Tổng ôn Từ N56",
          act: { type: "ets2027_vocab", day: 56 }
        },
        {
          id: "d56_2",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 3 Test 10 (chữa kỹ các đoạn bị mất điểm hôm qua)",
          btn: "🧩 Chữa sâu P3 T10",
          act: { type: "lc", test: 10, part: 3, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d56_3",
          kind: "dictation",
          text: "Nghe đục lỗ mức Khó Part 4 Test 10 (bắt trọn ý bài nói cuối cùng)",
          btn: "🧩 Chữa sâu P4 T10",
          act: { type: "lc", test: 10, part: 4, mode: "cloze", diff: "hard", rate: 1 }
        },
        {
          id: "d56_4",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 07 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T07",
          act: { type: "deck", id: "ets2026_t07", parts: null, exam: true }
        }
      ]
    },
    {
      day: 57,
      date: "2027-02-26",
      phase: 4,
      title: "Tổng ôn Từ vựng Đợt 3 + Chép Part 4 T10 & Full RC 2026 T08",
      targetTime: "95–110 phút",
      tip: "Tốc độ đọc của bạn lúc này đã khác hẳn ngày đầu! Luôn giữ nguyên tắc: còn 5 phút cuối tuyệt đối không bỏ trống bất kỳ câu nào — tô kín mọi đáp án còn lại.",
      tasks: [
        {
          id: "d57_1",
          kind: "vocab",
          text: "Tổng ôn Từ vựng ETS 2027 — Ngày 57 (Flashcard + Quiz từ đang học)",
          btn: "📘 Tổng ôn Từ N57",
          act: { type: "ets2027_vocab", day: 57 }
        },
        {
          id: "d57_2",
          kind: "dictation",
          text: "Nghe chép câu Part 4 Test 10 (1.0x · chốt sắc bén phản xạ nghe bài nói)",
          btn: "✍️ Chép câu P4 T10",
          act: { type: "lc", test: 10, part: 4, mode: "sentence", diff: "hard", rate: 1 }
        },
        {
          id: "d57_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 08 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T08",
          act: { type: "deck", id: "ets2026_t08", parts: null, exam: true }
        },
        {
          id: "d57_4",
          kind: "review",
          text: "Làm lại câu sai từ bộ ETS 2026 T07–T08 trong Sổ lỗi",
          btn: "🔁 Luyện lại Sổ lỗi",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 58,
      date: "2027-02-27",
      phase: 4,
      title: "Tổng ôn Từ vựng Đợt 4 + Tổng duyệt cuối: Full LC T10 & RC 2026 T09",
      targetTime: "110–125 phút",
      tip: "Lần chạy Full 200 câu tổng duyệt cuối cùng! Nghe lại Full Listening Test 10 sau khi đã chữa sâu để cảm nhận rõ tai mình bắt kịp từng câu tốc độ 1.0x.",
      tasks: [
        {
          id: "d58_1",
          kind: "vocab",
          text: "Tổng ôn Từ vựng ETS 2027 — Ngày 58 (củng cố toàn bộ từ gắn sao)",
          btn: "📘 Tổng ôn Từ N58",
          act: { type: "ets2027_vocab", day: 58 }
        },
        {
          id: "d58_2",
          kind: "exam",
          text: "Nghe kiểm chứng Full Listening Test 10 (100 câu · mục tiêu ≥75–80/100)",
          btn: "🎧 Full LC Test 10",
          act: { type: "lc", test: 10, part: "all", mode: "test", diff: "hard", rate: 1 }
        },
        {
          id: "d58_3",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 09 (100 câu · Bấm giờ chuẩn 75 phút)",
          btn: "⏱️ Full RC 2026 T09",
          act: { type: "deck", id: "ets2026_t09", parts: null, exam: true }
        },
        {
          id: "d58_4",
          kind: "review",
          text: "Mở Biểu đồ Phân tích Sổ lỗi chốt danh sách lỗi cần quét sạch ngày mai",
          btn: "📊 Phân tích Sổ lỗi",
          act: { type: "mistake", tab: "analytics" }
        }
      ]
    },
    {
      day: 59,
      date: "2027-02-28",
      phase: 4,
      title: "Chốt hạ ETS 2026 T10 & Quét sạch nhóm câu hay sai nhất",
      targetTime: "95–110 phút",
      tip: "Ngày áp chót (28/02/2027)! Hoàn tất nốt đề Reading ETS 2026 T10 rồi dành toàn lực làm sạch Sổ lỗi để ngày mai chỉ cần ôn nhẹ thư giãn.",
      tasks: [
        {
          id: "d59_1",
          kind: "vocab",
          text: "Tổng ôn Từ vựng ETS 2027 — Ngày 59 (rà lần cuối các từ dễ nhầm nghĩa)",
          btn: "📘 Tổng ôn Từ N59",
          act: { type: "ets2027_vocab", day: 59 }
        },
        {
          id: "d59_2",
          kind: "exam",
          text: "Full Reading ETS 2026 — Test 10 (100 câu · Bấm giờ 75 phút — chốt trọn 20 đề!)",
          btn: "⏱️ Full RC 2026 T10",
          act: { type: "deck", id: "ets2026_t10", parts: null, exam: true }
        },
        {
          id: "d59_3",
          kind: "review",
          text: "Kiểm tra Biểu đồ Phân tích Sổ lỗi để chắc chắn không còn nhóm câu nào dưới 70%",
          btn: "📊 Chốt Phân tích lỗi",
          act: { type: "mistake", tab: "analytics" }
        },
        {
          id: "d59_4",
          kind: "review",
          text: "Làm lại toàn bộ câu thuộc nhóm yếu nhất trong Sổ lỗi đến khi sạch bóng",
          btn: "🔁 Quét sạch Sổ lỗi",
          act: { type: "mistake", tab: "retry" }
        }
      ]
    },
    {
      day: 60,
      date: "2027-03-01",
      phase: 4,
      title: "Về đích 01/03/2027 — Ôn nhẹ giữ phong độ & Bùng nổ 600+!",
      targetTime: "45–60 phút",
      tip: "CHÚC MỪNG BẠN ĐÃ VỀ ĐÍCH 60 NGÀY (200 → 550–650+)! Hôm nay không làm đề nặng nữa — chỉ ôn nhẹ công thức, làm nóng tai 6 câu tranh, ăn uống đủ chất và ngủ sớm thật ngon!",
      tasks: [
        {
          id: "d60_1",
          kind: "vocab",
          text: "Tổng ôn Từ vựng ETS 2027 — Ngày 60 (lướt nhẹ 20 từ gắn sao để giữ cảm giác từ)",
          btn: "📘 Tổng ôn cuối N60",
          act: { type: "ets2027_vocab", day: 60 }
        },
        {
          id: "d60_2",
          kind: "cheat",
          text: "Đọc lướt trọn bộ Công thức Part 5–6 & Checklist tránh bẫy phòng thi",
          btn: "📌 Rà Công thức cuối",
          act: { type: "cheat" }
        },
        {
          id: "d60_3",
          kind: "review",
          text: "Làm nhẹ 15–20 câu hay nhầm nhất trong Sổ lỗi để khóa chặt điểm số",
          btn: "🔁 Ôn chốt Sổ lỗi",
          act: { type: "mistake", tab: "retry" }
        },
        {
          id: "d60_4",
          kind: "listening",
          text: "Nghe khởi động nhẹ Part 1 Test 09 (6 câu tranh tốc độ 1.0x) làm nóng tai, tự tin 600+!",
          btn: "🎧 Làm nóng tai P1",
          act: { type: "lc", test: 9, part: 1, mode: "test", diff: "medium", rate: 1 }
        }
      ]
    }
  ]
};
