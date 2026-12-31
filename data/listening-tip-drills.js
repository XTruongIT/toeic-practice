// Interactive Listening Tip Drills (Part 1, 2, 3, 4 — 51 original TOEIC-style drill questions)
// Trains exact traps from Công thức bỏ túi: being+V3, sound-alike, 5W1H/Yes-No, echo trap, indirect answers, changed plans, paraphrase.
window.LISTENING_TIP_DRILLS = {
  l1: {
    id: "l1",
    title: "🎧 Luyện mẹo Part 1 — Mô tả tranh (12 câu)",
    subtitle: "Luyện phản xạ né bẫy being + V3, bẫy đồng âm (sound-alike) và bẫy đúng nửa đầu – sai nửa sau.",
    mode: "p1",
    items: [
      {
        num: 1,
        scene: "🖼️ Bối cảnh tranh: Một bãi đậu xe ngoài trời trống vắng, 5 chiếc ô tô đỗ thẳng hàng cạnh vỉa hè, KHÔNG có người.",
        options: {
          A: "Cars are being parked along the curb.",
          B: "Vehicles are lined up in a row.",
          C: "A driver is opening a car door.",
          D: "Boxes are being loaded into a trunk."
        },
        answer: "B",
        tip: "Tranh KHÔNG có người → loại ngay (A) và (D) vì có 'being + V3' (hành động đang có người làm).",
        expl: "(B) dùng trạng thái tĩnh 'are lined up in a row' (xếp thành hàng) khớp hoàn toàn với ảnh tĩnh không có người."
      },
      {
        num: 2,
        scene: "🖼️ Bối cảnh tranh: Một người đàn ông mặc vest đang ngồi tại bàn làm việc, tay cầm tài liệu giấy đọc, máy tính xách tay đang đóng bên cạnh.",
        options: {
          A: "He is typing on a laptop computer.",
          B: "He is looking over some printed documents.",
          C: "He is standing beside a filing cabinet.",
          D: "He is hanging a coat on a hook."
        },
        answer: "B",
        tip: "Bẫy nửa đầu đúng – nửa sau sai hoặc bẫy vật có trong tranh (laptop có trên bàn nhưng đang ĐÓNG).",
        expl: "(B) 'looking over some printed documents' = đang xem tài liệu in. (A) sai vì laptop đang đóng."
      },
      {
        num: 3,
        scene: "🖼️ Bối cảnh tranh: Phòng họp trống không có ai, nhiều ghế xếp ngay ngắn quanh bàn dài, đèn trần đang bật.",
        options: {
          A: "Chairs are being arranged around a table.",
          B: "A presentation is being given to employees.",
          C: "The conference room is currently unoccupied.",
          D: "People are seated facing a projector screen."
        },
        answer: "C",
        tip: "Từ khóa vàng của tranh phòng trống: 'unoccupied / empty / arranged / set up' (KHÔNG có 'being').",
        expl: "(C) 'unoccupied' = không có người ngồi/trống. (A)(B) sai bẫy 'being + V3'; (D) sai vì không có người."
      },
      {
        num: 4,
        scene: "🖼️ Bối cảnh tranh: Hai người phụ nữ đứng cạnh nhau trong cửa hàng quần áo, một người đang chỉ tay vào chiếc áo treo trên giá.",
        options: {
          A: "They are trying on winter coats.",
          B: "One woman is pointing at a garment on a rack.",
          C: "They are paying at the checkout counter.",
          D: "A clerk is folding shirts on a shelf."
        },
        answer: "B",
        tip: "Tập trung hành động của bàn tay (pointing at = chỉ vào) và danh từ chỉ quần áo (garment / rack).",
        expl: "(B) tả chính xác hành động chỉ vào chiếc áo trên giá treo. (A)(C)(D) sai hành động."
      },
      {
        num: 5,
        scene: "🖼️ Bối cảnh tranh: Một nhân viên kỹ thuật đang cầm tua-vít sửa máy photocopy trong văn phòng.",
        options: {
          A: "A technician is pouring coffee into a cup.",
          B: "A copy machine is being repaired.",
          C: "Paper is stacked neatly on the floor.",
          D: "A man is carrying a ladder outdoors."
        },
        answer: "B",
        tip: "Bẫy đồng âm (copy ↔ coffee) ở câu (A)! Lần này CÓ người đang sửa trực tiếp → 'is being repaired' là ĐÚNG!",
        expl: "(B) 'is being repaired' đúng vì có kỹ thuật viên đang thao tác trực tiếp. (A) là bẫy đồng âm copy/coffee."
      },
      {
        num: 6,
        scene: "🖼️ Bối cảnh tranh: Kệ sách trong thư viện chất đầy sách ngăn nắp, không có người nào trong khung hình.",
        options: {
          A: "A librarian is shelving some books.",
          B: "Books are being checked out at the desk.",
          C: "Shelves are filled with books.",
          D: "Readers are browsing through magazines."
        },
        answer: "C",
        tip: "Không có người → loại ngay mọi câu có chủ ngữ chỉ người (A, D) và 'being + V3' (B).",
        expl: "(C) 'Shelves are filled with books' tả trạng thái tĩnh chính xác."
      },
      {
        num: 7,
        scene: "🖼️ Bối cảnh tranh: Một người đàn ông đang đeo tai nghe, đứng trước giá hàng trong siêu thị và cầm một hộp ngũ cốc lên xem nhãn.",
        options: {
          A: "He is examining an item from a display shelf.",
          B: "He is pushing a loaded shopping cart.",
          C: "He is sweeping the store aisle.",
          D: "He is stocking boxes onto a truck."
        },
        answer: "A",
        tip: "ETS hay paraphrase hành động cầm xem hàng thành 'examining / inspecting an item'.",
        expl: "(A) 'examining an item from a display shelf' = đang xem xét một món hàng trên kệ trưng bày."
      },
      {
        num: 8,
        scene: "🖼️ Bối cảnh tranh: Con đường lát đá ngoài trời có nhiều chậu hoa đặt dọc hai bên lối đi và vài chiếc ghế gỗ trống.",
        options: {
          A: "Potted plants have been placed along a walkway.",
          B: "Flowers are being watered by a gardener.",
          C: "Pedestrians are crossing a busy intersection.",
          D: "Benches are being painted by workers."
        },
        answer: "A",
        tip: "Tranh ngoài trời không có người → dùng 'have been + V3' (đã được đặt sẵn) thay vì 'are being + V3'.",
        expl: "(A) 'have been placed along a walkway' = đã được đặt dọc lối đi. (B)(D) sai bẫy 'being + V3'."
      },
      {
        num: 9,
        scene: "🖼️ Bối cảnh tranh: Một nữ đầu bếp đội mũ bếp đang thái rau trên thớt gỗ trong nhà bếp nhà hàng.",
        options: {
          A: "She is serving food to diners at a table.",
          B: "She is washing dishes in a sink.",
          C: "She is preparing ingredients on a cutting board.",
          D: "She is wiping down a glass window."
        },
        answer: "C",
        tip: "Nhìn kỹ động từ hành động tay: thái rau = preparing ingredients / chopping vegetables.",
        expl: "(C) tả chính xác hành động sơ chế nguyên liệu trên thớt."
      },
      {
        num: 10,
        scene: "🖼️ Bối cảnh tranh: Một nhóm 4 nhân viên ngồi quanh bàn tròn, tất cả đều hướng mắt nhìn vào một người đàn ông đang đứng chỉ lên biểu đồ trên bảng trắng.",
        options: {
          A: "A speaker is gesturing toward a board.",
          B: "Everyone in the room is standing up.",
          C: "A man is erasing notes from a whiteboard.",
          D: "Some workers are leaving the auditorium."
        },
        answer: "A",
        tip: "Cẩn thận từ tuyệt đối 'Everyone' (chỉ 1 người đứng, 4 người ngồi → B sai). 'gesturing toward' = chỉ tay về phía.",
        expl: "(A) 'gesturing toward a board' đúng hành động người đứng thuyết trình."
      },
      {
        num: 11,
        scene: "🖼️ Bối cảnh tranh: Bên trong quán cà phê, trên bàn gỗ có 2 tách cà phê và một cuốn sổ tay mở sẵn, ghế quanh bàn đều trống.",
        options: {
          A: "Customers are sipping coffee at a table.",
          B: "Beverages are being poured from a pot.",
          C: "An open notebook rests on a tabletop.",
          D: "A waiter is clearing away empty cups."
        },
        answer: "C",
        tip: "Động từ 'rests on / sits on / lies on' rất hay dùng cho đồ vật nằm yên trên mặt bàn.",
        expl: "(C) 'An open notebook rests on a tabletop' = cuốn sổ mở nằm trên mặt bàn. Các câu kia đều giả định có người."
      },
      {
        num: 12,
        scene: "🖼️ Bối cảnh tranh: Hai công nhân đội mũ bảo hộ đang cùng nhau nâng một tấm gỗ dài tại công trường.",
        options: {
          A: "Workers are lifting a piece of lumber together.",
          B: "A man is operating heavy machinery alone.",
          C: "Construction helmets are stacked on the ground.",
          D: "Timber is being unloaded from a boat."
        },
        answer: "A",
        tip: "Nghe đúng số lượng người (2 workers / together ≠ alone) và kiểm tra vế cuối (boat không có trong tranh).",
        expl: "(A) 'lifting a piece of lumber together' = cùng nâng tấm gỗ. (D) bẫy đúng nửa đầu nhưng sai 'from a boat'."
      }
    ]
  },

  l2: {
    id: "l2",
    title: "🎧 Luyện mẹo Part 2 — Hỏi – Đáp (15 câu)",
    subtitle: "Luyện khóa 2–3 từ đầu câu (5W1H), loại ngay Yes/No sai, né bẫy lặp từ (Echo) và nhận diện đáp án gián tiếp.",
    mode: "p2",
    items: [
      {
        num: 1,
        question: "When will the quarterly sales report be finalized?",
        options: {
          A: "Yes, sales increased last quarter.",
          B: "I bought it on sale yesterday.",
          C: "Ask Elena—she is compiling the final figures."
        },
        answer: "C",
        tip: "Câu hỏi WHEN → loại (A) vì có Yes, loại (B) vì bẫy lặp từ 'sales/sale'. Chọn (C) đáp án gián tiếp!",
        expl: "(C) 'Hỏi Elena, cô ấy đang tổng hợp số liệu cuối cùng' — kiểu đáp án đá sang người phụ trách rất hay đúng ở Part 2."
      },
      {
        num: 2,
        question: "Where should I store these extra brochure boxes?",
        options: {
          A: "In the supply closet down the hall.",
          B: "No, the store closes at six.",
          C: "About three hundred copies."
        },
        answer: "A",
        tip: "Câu hỏi WHERE → tìm giới từ nơi chốn (In the supply closet). Loại (B) vì bẫy đồng âm 'store' (cất giữ ≠ cửa hàng) + Yes/No.",
        expl: "(A) chỉ đúng vị trí cất đồ. (C) trả lời cho 'How many'."
      },
      {
        num: 3,
        question: "Who is leading the orientation for new hires tomorrow?",
        options: {
          A: "In conference room B.",
          B: "Mr. Patel from Human Resources.",
          C: "Yes, they were hired last month."
        },
        answer: "B",
        tip: "Câu hỏi WHO → bắt tên người / chức danh / phòng ban. Loại (A) nơi chốn, loại (C) Yes/No + lặp từ 'hires/hired'.",
        expl: "(B) nêu đúng tên người & phòng ban phụ trách."
      },
      {
        num: 4,
        question: "Why was the client meeting pushed back to Thursday?",
        options: {
          A: "Because the regional director's flight was delayed.",
          B: "Yes, Thursday works well for me.",
          C: "Please push the button on the left."
        },
        answer: "A",
        tip: "Câu hỏi WHY → ưu tiên 'Because / To V / For'. Loại (B) Yes/No, loại (C) bẫy lặp từ 'pushed/push'.",
        expl: "(A) nêu đúng lý do dời lịch họp."
      },
      {
        num: 5,
        question: "Would you prefer to review the draft now or after lunch?",
        options: {
          A: "Yes, I reviewed it thoroughly.",
          B: "Let's wait until after we eat.",
          C: "The restaurant is across the street."
        },
        answer: "B",
        tip: "Câu hỏi lựa chọn (A or B?) → LOẠI NGAY Yes/No (A)! Chọn phương án nghiêng về 1 trong 2 hoặc Either/Neither.",
        expl: "(B) chọn mốc 'after lunch' (paraphrase thành 'after we eat')."
      },
      {
        num: 6,
        question: "How long does the train ride to the airport take?",
        options: {
          A: "About forty-five minutes on the express line.",
          B: "It's three miles long.",
          C: "Take the elevator to the second floor."
        },
        answer: "A",
        tip: "HOW LONG + take = hỏi KHOẢNG THỜI GIAN. Loại (B) độ dài vật lý, loại (C) bẫy lặp từ 'take'.",
        expl: "(A) trả lời đúng khoảng thời gian 45 phút."
      },
      {
        num: 7,
        question: "Did you remember to submit the travel reimbursement form?",
        options: {
          A: "I'm traveling to Busan next week.",
          B: "Actually, I'm filling it out right now.",
          C: "Yes, I remember her name."
        },
        answer: "B",
        tip: "Câu hỏi Did you... có thể trả lời gián tiếp bằng 'Actually...' thay vì Yes/No. Loại (A)(C) vì bẫy lặp từ 'travel', 'remember'.",
        expl: "(B) 'Thật ra tôi đang điền ngay bây giờ' — trả lời tự nhiên cho việc đã nộp đơn chưa."
      },
      {
        num: 8,
        question: "The air conditioner in the lobby doesn't seem to be cooling properly.",
        options: {
          A: "I'll contact building maintenance right away.",
          B: "The condition of the road is great.",
          C: "Yes, I love cool weather."
        },
        answer: "A",
        tip: "Câu trần thuật (Statement) nêu sự cố → chọn câu đề xuất hướng xử lý hợp lý. Loại (B)(C) bẫy lặp từ 'condition/cool'.",
        expl: "(A) 'Tôi sẽ gọi bộ phận bảo trì tòa nhà ngay' khớp hoàn toàn lời phàn nàn."
      },
      {
        num: 9,
        question: "Haven't we ordered enough printer paper for the whole month?",
        options: {
          A: "The newspaper arrives at seven.",
          B: "We used more than usual for the workshop.",
          C: "In alphabetical order."
        },
        answer: "B",
        tip: "Câu hỏi phủ định (Haven't we...) → loại bẫy đồng âm/lặp từ 'paper/newspaper' (A) và 'ordered/order' (C).",
        expl: "(B) giải thích gián tiếp rằng tháng này dùng nhiều hơn bình thường nên không đủ."
      },
      {
        num: 10,
        question: "How much will it cost to upgrade our accounting software?",
        options: {
          A: "The IT team hasn't sent the quote yet.",
          B: "It was upgraded two years ago.",
          C: "At the main branch office."
        },
        answer: "A",
        tip: "HOW MUCH nhưng không có con số? Đừng hoảng — chọn ngay đáp án gián tiếp 'chưa có báo giá' (hasn't sent the quote yet)!",
        expl: "(A) 'Nhóm IT chưa gửi báo giá' là đáp án gián tiếp chuẩn ETS cho câu hỏi giá tiền."
      },
      {
        num: 11,
        question: "Could you help me carry these monitors upstairs?",
        options: {
          A: "Sure, just give me a minute to finish this e-mail.",
          B: "I monitor the website every day.",
          C: "The stairs were recently painted."
        },
        answer: "A",
        tip: "Câu nhờ vả 'Could you...?' → chọn câu đồng ý/từ chối lịch sự. Loại (B) lặp từ 'monitor', loại (C) lặp từ 'stairs'.",
        expl: "(A) đồng ý giúp sau 1 phút viết xong email."
      },
      {
        num: 12,
        question: "Which supplier offered the lowest bid for the renovation?",
        options: {
          A: "Yes, we renovated the kitchen.",
          B: "The committee is still reviewing the proposals.",
          C: "Supply is limited this season."
        },
        answer: "B",
        tip: "WHICH supplier → loại (A) Yes/No + lặp từ, loại (C) lặp từ 'supply'. Chọn (B) đáp án gián tiếp!",
        expl: "(B) 'Ủy ban vẫn đang xem xét các hồ sơ thầu' — chưa chốt được nhà cung cấp."
      },
      {
        num: 13,
        question: "You're attending the trade show in Chicago next month, aren't you?",
        options: {
          A: "My manager asked me to cover the booth here instead.",
          B: "The show starts at eight o'clock.",
          C: "Yes, I attended college there."
        },
        answer: "A",
        tip: "Câu hỏi đuôi (aren't you?) → bẫy (B) lặp 'show', bẫy (C) lặp 'attended' nhưng lệch thì quá khứ.",
        expl: "(A) trả lời gián tiếp là KHÔNG đi vì sếp nhờ trực gian hàng ở đây thay thế."
      },
      {
        num: 14,
        question: "How did you get to the convention center this morning?",
        options: {
          A: "Yes, I got there early.",
          B: "A coworker gave me a ride.",
          C: "It's in the center of town."
        },
        answer: "B",
        tip: "HOW + get to = hỏi PHƯƠNG TIỆN đi lại. Loại (A) Yes/No, loại (C) lặp từ 'center'.",
        expl: "(B) 'Đồng nghiệp cho tôi đi nhờ xe' trả lời đúng cách di chuyển."
      },
      {
        num: 15,
        question: "Why don't we move the display closer to the entrance?",
        options: {
          A: "Because I moved to a new apartment.",
          B: "That should attract more walk-in customers.",
          C: "The movie ended at nine."
        },
        answer: "B",
        tip: "CẨN THẬN BẪY! 'Why don't we...' KHÔNG phải hỏi lý do (Because) mà là LỜI ĐỀ NGHỊ (= Let's...)!",
        expl: "(B) đồng tình với đề xuất ('Như vậy sẽ thu hút thêm khách vãng lai'). (A) là bẫy kinh điển dùng 'Because' cho 'Why don't we'."
      }
    ]
  },

  l3: {
    id: "l3",
    title: "🎧 Luyện mẹo Part 3 — Hội thoại ngắn (12 câu · 4 đoạn)",
    subtitle: "Luyện đọc trước 3 câu hỏi, bắt trình tự 1→2→3 và né bẫy đổi kế hoạch giữa chừng (Early Mention Trap).",
    mode: "p3",
    passages: [
      {
        header: "Đoạn 1 (Câu 1–3) · Chủ đề: Đổi phòng hội thảo",
        script: "Man: Hi Hannah, have you reserved Room 204 for Thursday's onboarding workshop?\nWoman: I originally booked Room 204, but facilities just told me they're repainting that floor all week.\nMan: Oh no, we have thirty new hires coming. Where can we hold it instead?\nWoman: I already switched our reservation to the main auditorium on the first floor. Could you send an updated calendar invite to the attendees?\nMan: Sure, I'll take care of that right after I finish printing the handouts.",
        qs: [
          {
            num: 1,
            stem: "What event are the speakers preparing for?",
            options: { A: "A product launch", B: "A new-employee workshop", C: "A client dinner", D: "An annual board meeting" },
            answer: "B",
            tip: "Câu 1 nằm ngay 2 câu đầu: 'onboarding workshop' + 'thirty new hires' = hội thảo nhân viên mới.",
            expl: "Paraphrase: 'onboarding workshop' (hội thảo định hướng cho 30 nhân viên mới) = 'new-employee workshop'."
          },
          {
            num: 2,
            stem: "Where will the event actually take place?",
            options: { A: "In Room 204", B: "In the cafeteria", C: "In the main auditorium", D: "At a nearby hotel" },
            answer: "C",
            tip: "BẪY ĐỔI KẾ HOẠCH! Room 204 bị sơn lại → chốt cuối cùng là 'main auditorium'.",
            expl: "Người nữ nói 'switched our reservation to the main auditorium' → (A) Room 204 là bẫy thông tin ban đầu."
          },
          {
            num: 3,
            stem: "What will the man probably do next?",
            options: { A: "Call the facilities team", B: "Repaint the room", C: "Finish printing materials", D: "Cancel the reservation" },
            answer: "C",
            tip: "Câu 3 nằm câu CUỐI cùng. Nghe kỹ mốc thời gian 'right after I finish printing' → làm việc IN TÀI LIỆU trước!",
            expl: "Anh ấy nói sẽ gửi lịch mời SAU KHI in xong tài liệu ('finish printing the handouts') → việc làm ngay tiếp theo là (C)."
          }
        ]
      },
      {
        header: "Đoạn 2 (Câu 4–6) · Chủ đề: Lỗi đơn hàng & giải pháp",
        script: "Woman: Good morning, Crestline Office Supplies. How can I help you?\nMan: Hello, I'm calling about order number 4820. We ordered twelve ergonomic chairs, but only ten arrived this morning.\nWoman: I sincerely apologize for that mistake. Let me check our warehouse log... Yes, two chairs were accidentally left off the truck.\nMan: We need them before Monday's client visit.\nWoman: No problem. I'll arrange an express courier for tomorrow morning at no extra charge, and I'll e-mail you the tracking link shortly.",
        qs: [
          {
            num: 4,
            stem: "Why is the man calling?",
            options: { A: "To cancel an order", B: "To report missing items in a delivery", C: "To request a catalog", D: "To change a billing address" },
            answer: "B",
            tip: "Bắt lý do gọi ngay đầu băng: đặt 12 chiếc nhưng chỉ giao 10 → thiếu hàng.",
            expl: "'ordered twelve... only ten arrived' = báo thiếu hàng trong đơn giao (missing items)."
          },
          {
            num: 5,
            stem: "When does the man need the remaining items?",
            options: { A: "Before Monday", B: "This afternoon", C: "Next Friday", D: "At the end of the month" },
            answer: "A",
            tip: "Bắt mốc thời gian ở giữa hội thoại: 'before Monday's client visit'.",
            expl: "Ông cần đủ ghế trước chuyến thăm của khách hàng vào thứ Hai."
          },
          {
            num: 6,
            stem: "What does the woman offer to do?",
            options: { A: "Issue a full refund", B: "Send the items by express delivery for free", C: "Visit the man's office personally", D: "Upgrade the chair model" },
            answer: "B",
            tip: "Paraphrase cuối đoạn: 'express courier... at no extra charge' = giao nhanh miễn phí.",
            expl: "'at no extra charge' = miễn phí (for free); 'express courier' = express delivery."
          }
        ]
      },
      {
        header: "Đoạn 3 (Câu 7–9) · Chủ đề: Câu hỏi hàm ý (What does X mean?)",
        script: "Man: Mei, do you think we can add two more case studies to the annual brochure before we send it to the printer?\nWoman: The printer's deadline is at five o'clock today, and it's already three-thirty.\nMan: Right, I completely forgot how tight the schedule is. Let's save those case studies for the website update next week instead.\nWoman: Good call. I'll send the current file over to the print shop now.",
        qs: [
          {
            num: 7,
            stem: "What are the speakers discussing?",
            options: { A: "Hiring a graphic designer", B: "Finalizing a company brochure", C: "Planning a trade show", D: "Replacing an office printer" },
            answer: "B",
            tip: "Câu đầu nhắc 'annual brochure before we send it to the printer' → chốt tài liệu brochure.",
            expl: "Hai người đang bàn việc hoàn thiện brochure thường niên trước khi gửi đi in."
          },
          {
            num: 8,
            stem: "What does the woman imply when she says, 'The printer's deadline is at five o'clock today, and it's already three-thirty'?",
            options: { A: "She wants to leave work early.", B: "The print shop is closed today.", C: "There is not enough time to add more content.", D: "The brochure was already printed." },
            answer: "C",
            tip: "Câu hàm ý: đọc/nghe câu hỏi NGAY TRƯỚC đó (nam đòi thêm 2 case studies) → nữ nhắc còn 1,5 tiếng là từ chối khéo vì không kịp!",
            expl: "Bà ám chỉ không còn đủ thời gian để chèn thêm nội dung mới trước hạn chót 5 giờ."
          },
          {
            num: 9,
            stem: "Where will the extra case studies be used instead?",
            options: { A: "In a newspaper ad", B: "On the company website", C: "In a training manual", D: "At a staff meeting" },
            answer: "B",
            tip: "Nghe chốt cuối cùng sau từ 'instead': 'for the website update next week'.",
            expl: "Người nam quyết định để dành 2 bài đó cho bản cập nhật website tuần sau."
          }
        ]
      },
      {
        header: "Đoạn 4 (Câu 10–12) · Chủ đề: Ghép bảng giá (Graphic Question)",
        visual: "<table><tr><th>Gói dịch vụ (Catering)</th><th>Số khách</th><th>Giá</th></tr><tr><td>Basic</td><td>Tối đa 25</td><td>$350</td></tr><tr><td>Standard</td><td>Tối đa 50</td><td>$620</td></tr><tr><td>Executive</td><td>Tối đa 80</td><td>$950</td></tr><tr><td>Grand</td><td>Tối đa 120</td><td>$1,300</td></tr></table>",
        script: "Woman: Hi Ben, we need to finalize the catering package for Friday's award luncheon.\nMan: Let's see—initially we expected about forty guests, so I thought the Standard package would be enough.\nWoman: Actually, sixty-five people have confirmed attendance so far, and we want a little extra buffer.\nMan: In that case, we'd better move up to the next tier that covers up to eighty people. I'll call the caterer now to confirm.",
        qs: [
          {
            num: 10,
            stem: "What event are the speakers planning?",
            options: { A: "A retirement party", B: "An award luncheon", C: "A grand opening", D: "A charity auction" },
            answer: "B",
            tip: "Câu đầu tiên nêu trực tiếp: 'Friday's award luncheon'.",
            expl: "Họ đang chuẩn bị tiệc trưa trao giải vào thứ Sáu."
          },
          {
            num: 11,
            stem: "Look at the table. How much will the speakers probably pay for catering?",
            options: { A: "$350", B: "$620", C: "$950", D: "$1,300" },
            answer: "C",
            tip: "MẸO CÂU BIỂU ĐỒ: Băng nói số khách 'up to eighty people' (cột Số khách) → dóng ngang sang cột Giá = $950! ($620 là bẫy kế hoạch ban đầu).",
            expl: "Ban đầu dự kiến 40 khách (Standard $620), nhưng 65 người xác nhận nên nâng lên gói 'up to 80' = Executive ($950)."
          },
          {
            num: 12,
            stem: "What will the man do next?",
            options: { A: "E-mail the guest list", B: "Phone the catering company", C: "Reserve a banquet hall", D: "Order extra tables" },
            answer: "B",
            tip: "Câu cuối băng: 'call the caterer' được paraphrase thành 'Phone the catering company'.",
            expl: "'call' = 'phone' (gọi điện thoại)."
          }
        ]
      }
    ]
  },

  l4: {
    id: "l4",
    title: "🎧 Luyện mẹo Part 4 — Bài nói ngắn (12 câu · 4 đoạn)",
    subtitle: "Luyện bắt 2 giây đầu (Ai nói / Cho ai), nhận diện Paraphrase và giữ nhịp không bỏ lỡ câu kế tiếp.",
    mode: "p4",
    passages: [
      {
        header: "Đoạn 1 (Câu 1–3) · Thông báo nội bộ văn phòng",
        script: "Attention all staff at Harborview Medical Clinic. Beginning this Saturday, the north parking garage will be closed for three days so crews can resurface the pavement and repaint the lane markings. During this time, employees may park free of charge in the visitor lot on Pine Street by showing their staff ID card at the gate. Please allow an extra ten minutes for your commute on Monday morning.",
        qs: [
          {
            num: 1,
            stem: "Who is the announcement mainly intended for?",
            options: { A: "Hospital patients", B: "Clinic employees", C: "Construction workers", D: "Delivery drivers" },
            answer: "B",
            tip: "Bắt ngay 2 giây đầu: 'Attention all staff at Harborview Medical Clinic' → staff = employees.",
            expl: "Thông báo gửi toàn bộ nhân viên phòng khám (staff = employees)."
          },
          {
            num: 2,
            stem: "Why will the north parking garage be closed?",
            options: { A: "To install electric chargers", B: "To repair and repaint the surface", C: "To expand the building entrance", D: "To host a weekend festival" },
            answer: "B",
            tip: "Paraphrase: 'resurface the pavement and repaint the lane markings' = sửa mặt đường và sơn lại vạch.",
            expl: "Bãi xe đóng 3 ngày để làm lại mặt đường và kẻ lại vạch sơn."
          },
          {
            num: 3,
            stem: "What must listeners do to use the visitor lot for free?",
            options: { A: "Register their license plate online", B: "Present employee identification", C: "Arrive before 7:00 A.M.", D: "Pay a refundable deposit" },
            answer: "B",
            tip: "Paraphrase kinh điển Part 4: 'showing their staff ID card' = 'Present employee identification'.",
            expl: "'show' = 'present'; 'staff ID card' = 'employee identification'."
          }
        ]
      },
      {
        header: "Đoạn 2 (Câu 4–6) · Thư thoại (Voicemail)",
        script: "Hi Mr. Morales, this is Claire from Apex Dental Care calling to confirm your annual checkup scheduled for Tuesday, May 12, at 2:30 P.M. Since this is your first visit since we moved to our new suite on Oak Avenue, please arrive fifteen minutes early to update your insurance paperwork. If you need to reschedule, call us at 555-0194 at least twenty-four hours in advance to avoid a cancellation fee.",
        qs: [
          {
            num: 4,
            stem: "What is the purpose of the phone call?",
            options: { A: "To remind a patient about an appointment", B: "To share laboratory test results", C: "To advertise a whitening discount", D: "To follow up on a job application" },
            answer: "A",
            tip: "Bắt cụm mục đích ngay câu 1: 'calling to confirm your annual checkup'.",
            expl: "Gọi để xác nhận/nhắc lịch khám định kỳ ('confirm your annual checkup')."
          },
          {
            num: 5,
            stem: "Why is Mr. Morales asked to arrive early?",
            options: { A: "Parking is very limited.", B: "He needs to update his insurance forms.", C: "The doctor has a tight schedule.", D: "A new X-ray machine is being tested." },
            answer: "B",
            tip: "Nghe lý do ngay sau 'arrive fifteen minutes early to...': 'update your insurance paperwork'.",
            expl: "Paraphrase: 'insurance paperwork' = 'insurance forms'."
          },
          {
            num: 6,
            stem: "What will happen if Mr. Morales cancels less than 24 hours ahead?",
            options: { A: "His insurance will expire.", B: "He will be charged a fee.", C: "He must wait two months.", D: "He will be transferred to another clinic." },
            answer: "B",
            tip: "Nghe câu cuối: 'to avoid a cancellation fee' → nếu báo muộn sẽ bị tính phí hủy lịch.",
            expl: "Gọi trước ít nhất 24h để tránh phí hủy → hủy sát giờ sẽ bị tính phí ('be charged a fee')."
          }
        ]
      },
      {
        header: "Đoạn 3 (Câu 7–9) · Hướng dẫn tham quan (Tour Guide)",
        script: "Welcome everyone to the Riverfront Botanical Conservatory. My name is Kenji, and I'll be guiding you through our rare orchid pavilion this afternoon. Please remember that flash photography is not permitted inside the glasshouse, as bright light can stress delicate plants. After our forty-minute walk, we will stop by the gift shop, where today's tour guests receive fifteen percent off any potted plant.",
        qs: [
          {
            num: 7,
            stem: "Who most likely is the speaker?",
            options: { A: "A museum security guard", B: "A botanical tour guide", C: "A wedding photographer", D: "A landscape architect" },
            answer: "B",
            tip: "2 giây đầu: 'Welcome everyone... I'll be guiding you through...' → hướng dẫn viên.",
            expl: "Kenji tự giới thiệu là người dẫn đoàn tham quan vườn thực vật."
          },
          {
            num: 8,
            stem: "What are visitors prohibited from doing inside the glasshouse?",
            options: { A: "Touching the glass walls", B: "Using a camera flash", C: "Bringing bottled water", D: "Talking loudly" },
            answer: "B",
            tip: "Paraphrase: 'not permitted' = 'prohibited'; 'flash photography' = 'using a camera flash'.",
            expl: "Không được chụp ảnh có đèn flash vì ánh sáng mạnh ảnh hưởng cây."
          },
          {
            num: 9,
            stem: "What perk is offered to tour participants today?",
            options: { A: "A free botanical guidebook", B: "A discount on plants at the gift shop", C: "Complimentary tea and snacks", D: "Priority entry to a lecture" },
            answer: "B",
            tip: "Câu cuối băng: 'receive fifteen percent off any potted plant' = giảm giá cây ở cửa hàng quà tặng.",
            expl: "'15% off' = 'a discount'."
          }
        ]
      },
      {
        header: "Đoạn 4 (Câu 10–12) · Phát thanh / Quảng cáo (Radio Broadcast)",
        script: "You're listening to WBRT Business Radio. Up next, we'll speak with chef Sofia Lindqvist, whose restaurant Nordic Hearth just won the National Culinary Innovation Award. She will discuss how switching entirely to locally sourced grains helped cut her kitchen's supply costs by twenty percent. Stay tuned right after a brief traffic update—and don't forget to submit your questions for Chef Lindqvist through our mobile app.",
        qs: [
          {
            num: 10,
            stem: "Why is Sofia Lindqvist being interviewed?",
            options: { A: "She recently opened a cooking school.", B: "Her restaurant received a prestigious award.", C: "She published a travel memoir.", D: "She is running for city council." },
            answer: "B",
            tip: "Bắt cụm 'just won the National Culinary Innovation Award' → paraphrase 'received a prestigious award'.",
            expl: "Nhà hàng của bà vừa đoạt Giải thưởng Sáng tạo Ẩm thực Quốc gia."
          },
          {
            num: 11,
            stem: "What benefit of using local grains will Ms. Lindqvist mention?",
            options: { A: "Faster cooking times", B: "Lower supply expenses", C: "Longer shelf life", D: "Higher staff retention" },
            answer: "B",
            tip: "Paraphrase số liệu: 'cut her kitchen's supply costs by twenty percent' = 'Lower supply expenses'.",
            expl: "'cut costs' = 'lower expenses' (giảm chi phí nguyên liệu)."
          },
          {
            num: 12,
            stem: "What will listeners hear immediately before the interview?",
            options: { A: "A weather forecast", B: "A traffic report", C: "A commercial for a mobile app", D: "A live musical performance" },
            answer: "B",
            tip: "Nghe trình tự thời gian câu cuối: 'right after a brief traffic update' → nghe bản tin giao thông TRƯỚC buổi phỏng vấn!",
            expl: "'traffic update' = 'traffic report'."
          }
        ]
      }
    ]
  }
};


// === ETS 2026-Style Extended Practice Sets (Part 1 Set 2: 12q · Part 2 Full Set 2: 25q) ===
window.LISTENING_TIP_DRILLS.l1_s2 = {
  id: "l1_s2",
  title: "🎧 Part 1 · Bộ 2 chuẩn ETS 2026 (12 câu)",
  subtitle: "Từ vựng tần suất cao ETS 2025–2026: light fixtures, leaning against, adjusting, paronyms (sign/assignment, seated/sheet) & bẫy trạng thái tĩnh.",
  mode: "p1",
  items: [
    {
      num: 1,
      scene: "🖼️ Bối cảnh tranh: Sảnh khách sạn sang trọng không có người, nhiều đèn chùm/đèn trần treo dọc trần nhà và ghế sofa đặt đối diện nhau.",
      options: {
        A: "Guests are checking in at the reception desk.",
        B: "Light fixtures are hanging from the ceiling.",
        C: "Sofas are being carried into the lobby.",
        D: "A carpet is being rolled up on the floor."
      },
      answer: "B",
      tip: "Cụm từ tủ ETS 2025–2026 cho tranh không có người: 'Light fixtures are hanging from the ceiling' (đèn chiếu sáng treo từ trần).",
      expl: "(B) tả đúng trạng thái tĩnh. (A) sai vì không có khách; (C)(D) sai bẫy 'being + V3'."
    },
    {
      num: 2,
      scene: "🖼️ Bối cảnh tranh: Một người đàn ông đứng ngoài hiên nhà, dựa một chiếc thang nhôm vào bức tường gạch rồi lùi ra nhìn.",
      options: {
        A: "A ladder is leaning against an exterior wall.",
        B: "A worker is climbing onto the roof.",
        C: "Bricks are being stacked on a truck.",
        D: "A window is being replaced."
      },
      answer: "A",
      tip: "Cụm giới từ cực hay ra: 'leaning against' = dựa vào (tường/hàng rào/cột).",
      expl: "(A) 'leaning against an exterior wall' = chiếc thang đang dựa vào tường ngoài trời."
    },
    {
      num: 3,
      scene: "🖼️ Bối cảnh tranh: Một nữ nhân viên văn phòng đang đứng cạnh máy in, cúi người chỉnh lại khay giấy.",
      options: {
        A: "She is adjusting a tray on a piece of office equipment.",
        B: "She is signing a delivery assignment.",
        C: "She is seated at a long conference table.",
        D: "She is hanging a calendar on the wall."
      },
      answer: "A",
      tip: "ETS hay gọi máy in/máy scan/máy chiếu chung chung là 'a piece of office equipment' kết hợp động từ 'adjusting' (điều chỉnh).",
      expl: "(A) tả chính xác hành động điều chỉnh khay máy văn phòng."
    },
    {
      num: 4,
      scene: "🖼️ Bối cảnh tranh: Cây cầu nhỏ bắc qua dòng suối trong công viên, mặt cầu mới lát xong sạch sẽ, không có công nhân hay xe cộ nào.",
      options: {
        A: "The bridge is being repaired by a crew.",
        B: "Boats are docked beneath the bridge.",
        C: "A pedestrian walkway crosses over a stream.",
        D: "Trees are being trimmed along the bank."
      },
      answer: "C",
      tip: "Bẫy kinh điển: không có công nhân → loại (A) 'is being repaired' và (D) 'are being trimmed'!",
      expl: "(C) 'crosses over a stream' = bắc qua dòng suối, tả cảnh tĩnh chuẩn xác."
    },
    {
      num: 5,
      scene: "🖼️ Bối cảnh tranh: Một nhân viên nhà hàng đeo tạp dề đang dùng khăn lau mặt bàn gỗ sau khi khách rời đi.",
      options: {
        A: "He is wiping down a dining table.",
        B: "He is pouring water for seated guests.",
        C: "He is sweeping the kitchen floor.",
        D: "He is folding a bed sheet."
      },
      answer: "A",
      tip: "Phân biệt động từ lau/quét: 'wiping down' (lau mặt bàn/kính) ≠ 'sweeping' (quét sàn bằng chổi). Chú ý bẫy đồng âm seated/sheet!",
      expl: "(A) 'wiping down a dining table' = đang lau sạch bàn ăn."
    },
    {
      num: 6,
      scene: "🖼️ Bối cảnh tranh: Trong xưởng sản xuất, các thùng carton lớn được xếp chồng lên nhau trên pallet gỗ cạnh lối đi trống.",
      options: {
        A: "Cartons have been stacked on wooden pallets.",
        B: "Boxes are being taped shut by staff.",
        C: "A forklift is moving through the aisle.",
        D: "Shelves are being bolted to the wall."
      },
      answer: "A",
      tip: "Tranh nhà kho không có người → 'have been stacked on' (đã được xếp chồng trên) đánh bại mọi phương án 'being + V3'.",
      expl: "(A) tả đúng trạng thái thùng đã xếp sẵn trên pallet gỗ."
    },
    {
      num: 7,
      scene: "🖼️ Bối cảnh tranh: Hai người phụ nữ mặc áo khoác đang đi bộ song song trên vỉa hè, một người cầm ô đã gập gọn.",
      options: {
        A: "They are opening umbrellas in the rain.",
        B: "They are walking side by side along a sidewalk.",
        C: "They are waiting in line at a bus stop.",
        D: "They are seated on a park bench."
      },
      answer: "B",
      tip: "Bẫy chi tiết nhỏ: cầm ô ĐÃ GẬP ≠ đang mở ô (A). 'side by side' = đi song song cạnh nhau.",
      expl: "(B) 'walking side by side along a sidewalk' khớp 100% ảnh."
    },
    {
      num: 8,
      scene: "🖼️ Bối cảnh tranh: Một người đàn ông đeo kính đang đứng trước bảng chỉ dẫn trong bảo tàng và đọc thông tin trên tấm biển.",
      options: {
        A: "He is reading a posted sign.",
        B: "He is completing a written assignment.",
        C: "He is painting a wooden frame.",
        D: "He is taking a photograph of a statue."
      },
      answer: "A",
      tip: "Bẫy gần âm kinh điển ETS: 'sign' (biển báo) ↔ 'assignment' (bài tập/nhiệm vụ)!",
      expl: "(A) 'reading a posted sign' = đang đọc tấm biển được treo/dán."
    },
    {
      num: 9,
      scene: "🖼️ Bối cảnh tranh: Quầy bánh ngọt trong tiệm bánh: nhiều khay bánh mì bày sau tủ kính, một nhân viên đang gắp bánh bằng kẹp cho khách.",
      options: {
        A: "Baked goods are displayed in a glass case.",
        B: "Customers are clearing trays from a counter.",
        C: "A baker is sweeping flour off the floor.",
        D: "The bakery is closed for renovations."
      },
      answer: "A",
      tip: "Đồ trưng bày sau tủ kính luôn dùng cụm: 'displayed in a glass case'.",
      expl: "(A) tả đúng các món bánh trưng bày trong tủ kính."
    },
    {
      num: 10,
      scene: "🖼️ Bối cảnh tranh: Một người phụ nữ ngồi tại bàn làm việc, tay phải cầm điện thoại áp lên tai, tay trái đang ghi chép vào sổ.",
      options: {
        A: "She is writing notes while speaking on the phone.",
        B: "She is unplugging a cord from an outlet.",
        C: "She is closing a binder on a shelf.",
        D: "She is handing a folder to a colleague."
      },
      answer: "A",
      tip: "Tranh 1 người làm 2 hành động đồng thời: kiểm tra CẢ HAI vế đều phải đúng (writing notes + speaking on the phone).",
      expl: "(A) đúng trọn vẹn cả 2 hành động tay."
    },
    {
      num: 11,
      scene: "🖼️ Bối cảnh tranh: Ngoài trời gần bến cảng, nhiều chiếc thuyền buồm neo đậu sát cầu tàu gỗ, bầu trời quang đãng không có người.",
      options: {
        A: "Several boats are moored beside a dock.",
        B: "Passengers are boarding a ferry.",
        C: "Sailors are raising sails on a ship.",
        D: "Cargo is being lifted by a crane."
      },
      answer: "A",
      tip: "Từ vựng tủ Part 1 cảnh cảng biển: 'moored / docked beside a dock / pier' (neo đậu cạnh cầu tàu).",
      expl: "(A) 'moored beside a dock' = đang neo đậu bên cầu tàu."
    },
    {
      num: 12,
      scene: "🖼️ Bối cảnh tranh: Một nhân viên kỹ thuật mặc áo phản quang đang kiểm tra đồng hồ đo gắn trên đường ống công nghiệp.",
      options: {
        A: "He is inspecting a gauge on a pipe.",
        B: "He is paving a roadway with asphalt.",
        C: "He is loading pipes onto a flatbed truck.",
        D: "He is removing his safety vest."
      },
      answer: "A",
      tip: "Động từ 'inspecting / checking / examining' rất hay đi với kỹ thuật viên kiểm tra thiết bị/đồng hồ đo (gauge).",
      expl: "(A) 'inspecting a gauge on a pipe' khớp hoàn toàn bối cảnh."
    }
  ]
};

window.LISTENING_TIP_DRILLS.l2_s2 = {
  id: "l2_s2",
  title: "🎧 Part 2 · Bộ 2 trọn bộ 1 đề chuẩn ETS 2026 (25 câu)",
  subtitle: "Mô phỏng đúng 25 câu Part 2 thật: đủ 3 mẫu đáp án gián tiếp (Ủy thác · Tùy thuộc · Hỏi ngược), bẫy Echo, bẫy đồng âm (fee/see, board/bored) & Statement.",
  mode: "p2",
  items: [
    {
      num: 1,
      question: "Who should I forward these expense receipts to?",
      options: { A: "Check with Marcus in accounting.", B: "Yes, it was quite expensive.", C: "Move forward two steps." },
      answer: "A",
      tip: "Mẫu gián tiếp A (Ủy thác / Referral): hỏi WHO → 'Check with [tên người / phòng ban]'. Loại (B)(C) bẫy lặp từ expense/forward.",
      expl: "(A) hướng dẫn chuyển cho Marcus ở phòng kế toán."
    },
    {
      num: 2,
      question: "When will the main conference room be available?",
      options: { A: "That depends on when the board meeting finishes.", B: "On the fourth floor.", C: "Yes, we have plenty of room." },
      answer: "A",
      tip: "Mẫu gián tiếp B (Tùy thuộc / Depends): 'That depends on when...' rất hay đúng cho câu hỏi WHEN!",
      expl: "(A) tùy vào lúc nào cuộc họp hội đồng quản trị kết thúc."
    },
    {
      num: 3,
      question: "Why was the warehouse shipment postponed?",
      options: { A: "Didn't you see the e-mail from the vendor?", B: "At the post office downtown.", C: "Yes, we shipped it by sea." },
      answer: "A",
      tip: "Mẫu gián tiếp C (Hỏi ngược / Counter-question): 'Didn't you see the e-mail...?' trả lời gián tiếp cho WHY. Loại (B) bẫy post/postponed, (C) Yes/No.",
      expl: "(A) hỏi ngược lại 'Bạn chưa xem email từ nhà cung cấp à?' (lý do đã có trong email)."
    },
    {
      num: 4,
      question: "Where can I pick up my updated security badge?",
      options: { A: "At the front reception desk.", B: "Every Tuesday morning.", C: "I picked the blue one." },
      answer: "A",
      tip: "WHERE → giới từ nơi chốn 'At the front reception desk'. Loại (B) thời gian, (C) lặp từ 'pick/picked'.",
      expl: "(A) chỉ đúng vị trí nhận thẻ an ninh."
    },
    {
      num: 5,
      question: "How much is the registration fee for the trade conference?",
      options: { A: "I can see the stage clearly.", B: "Early applicants get in for ninety dollars.", C: "No, it's not free." },
      answer: "B",
      tip: "Bẫy đồng âm ETS: 'fee' (lệ phí) ↔ 'see' (nhìn thấy) ở (A) và 'free' (miễn phí) ở (C)!",
      expl: "(B) nêu đúng mức phí đăng ký 90 đô la cho người đăng ký sớm."
    },
    {
      num: 6,
      question: "Did the client approve the revised contract?",
      options: { A: "Our legal team is still waiting for their signature.", B: "Yes, I drove past the office.", C: "It's a two-year contact lens." },
      answer: "A",
      tip: "Câu hỏi Did... trả lời gián tiếp: 'vẫn đang chờ chữ ký' (= chưa duyệt xong). Loại (C) bẫy gần âm contract/contact.",
      expl: "(A) cho biết trạng thái thực tế của hợp đồng."
    },
    {
      num: 7,
      question: "Would you like the meeting minutes e-mailed or printed out?",
      options: { A: "A digital copy is fine, thanks.", B: "Yes, about twenty minutes.", C: "The printer is out of toner." },
      answer: "A",
      tip: "Câu lựa chọn (e-mailed OR printed?) → LOẠI ngay Yes/No (B) + bẫy lặp từ 'minutes'! 'A digital copy' = e-mailed.",
      expl: "(A) chọn bản điện tử (paraphrase của e-mailed)."
    },
    {
      num: 8,
      question: "Which candidate did the hiring committee select?",
      options: { A: "They haven't reached a final decision yet.", B: "In the committee room.", C: "Yes, she's a great candidate." },
      answer: "A",
      tip: "WHICH + chưa chốt → đáp án gián tiếp 'haven't reached a final decision yet' (chưa ra quyết định cuối).",
      expl: "(A) trả lời chuẩn ETS khi kết quả chưa được công bố."
    },
    {
      num: 9,
      question: "Could you review the travel itinerary before noon?",
      options: { A: "I'm in meetings all morning, so I'll check it at one.", B: "The view from the hotel was amazing.", C: "Yes, I traveled there last year." },
      answer: "A",
      tip: "Câu nhờ vả 'Could you...?' → từ chối khéo kèm đề xuất giờ khác. Loại (B) gần âm review/view, (C) lặp từ travel.",
      expl: "(A) bận họp cả sáng nên sẽ xem vào lúc 1 giờ chiều."
    },
    {
      num: 10,
      question: "What time does the shuttle bus depart for the airport?",
      options: { A: "Every thirty minutes on the hour and half hour.", B: "From the north terminal.", C: "It's a very spacious bus." },
      answer: "A",
      tip: "WHAT TIME → tần suất/mốc giờ chạy xe. Loại (B) nơi chốn, (C) lặp từ 'bus'.",
      expl: "(A) nêu rõ lịch xe chạy 30 phút một chuyến."
    },
    {
      num: 11,
      question: "Isn't the inventory audit scheduled for this Friday?",
      options: { A: "No, it was moved to next Monday.", B: "The auditorium seats two hundred.", C: "Yes, we invented that tool." },
      answer: "A",
      tip: "Bẫy gần âm kép: 'audit' ↔ 'auditorium' (B) và 'inventory' ↔ 'invented' (C)!",
      expl: "(A) đính chính lịch kiểm kho đã dời sang thứ Hai tuần sau."
    },
    {
      num: 12,
      question: "How can I reset my company e-mail password?",
      options: { A: "Submit a quick ticket on the IT help portal.", B: "Yes, I passed the test.", C: "By Friday afternoon." },
      answer: "A",
      tip: "HOW can I... = hỏi CÁCH THỨC làm. Loại (B) Yes/No + gần âm password/passed, (C) thời gian.",
      expl: "(A) chỉ đúng cách gửi yêu cầu đặt lại mật khẩu."
    },
    {
      num: 13,
      question: "I can't seem to connect my laptop to the projector.",
      options: { A: "Try using the adapter cable in that drawer.", B: "The project finished ahead of schedule.", C: "Yes, it's a very light laptop." },
      answer: "A",
      tip: "Câu trần thuật (Statement) báo lỗi kỹ thuật → chọn câu gợi ý cách sửa. Loại (B) gần âm projector/project.",
      expl: "(A) gợi ý dùng dây chuyển đổi trong ngăn kéo."
    },
    {
      num: 14,
      question: "Have you consulted the department head about the budget cuts?",
      options: { A: "We're meeting at three to go over the numbers.", B: "No, I have a slight headache.", C: "Cut along the dotted line." },
      answer: "A",
      tip: "Bẫy lặp từ / gần âm: 'head' ↔ 'headache' (B), 'cuts' ↔ 'cut' (C). Chọn (A) trả lời gián tiếp!",
      expl: "(A) cho biết 3 giờ chiều nay sẽ họp để bàn về các con số."
    },
    {
      num: 15,
      question: "Where is the new regional branch going to open?",
      options: { A: "Hasn't management announced the location yet?", B: "Usually at nine in the morning.", C: "Yes, the door is open." },
      answer: "A",
      tip: "Mẫu hỏi ngược (Counter-question) cho WHERE: 'Hasn't management announced the location yet?' Loại (B) giờ mở cửa, (C) lặp từ 'open'.",
      expl: "(A) phản hồi tự nhiên rằng ban quản lý chưa công bố địa điểm."
    },
    {
      num: 16,
      question: "Why don't we reschedule the photoshoot for tomorrow morning?",
      options: { A: "Because the schedule was printed yesterday.", B: "That works—the lighting will be much better then.", C: "She's a talented photographer." },
      answer: "B",
      tip: "Nhắc lại bẫy 'Why don't we...' = LỜI ĐỀ NGHỊ (= Let's...), KHÔNG chọn câu trả lời 'Because...' (A)!",
      expl: "(B) đồng ý dời sang sáng mai vì ánh sáng sẽ đẹp hơn."
    },
    {
      num: 17,
      question: "How often do we back up the customer database?",
      options: { A: "Automatically at midnight every day.", B: "In the back of the building.", C: "About five thousand records." },
      answer: "A",
      tip: "HOW OFTEN = hỏi TẦN SUẤT (every day/week/month). Loại (B) lặp từ 'back', (C) trả lời cho 'How many'.",
      expl: "(A) sao lưu tự động lúc nửa đêm mỗi ngày."
    },
    {
      num: 18,
      question: "The catering company forgot to bring serving spoons.",
      options: { A: "There are spare ones in the office kitchenette.", B: "Yes, I brought my own lunch.", C: "The food will be served soon." },
      answer: "A",
      tip: "Statement nêu sự cố thiếu đồ → chọn câu đưa giải pháp tức thì! Loại (C) gần âm spoons/soon.",
      expl: "(A) báo có thìa dự phòng trong bếp nhỏ văn phòng."
    },
    {
      num: 19,
      question: "Do you know whether Mr. Cho is attending the press briefing?",
      options: { A: "His flight doesn't land until six, so probably not.", B: "Press the green button to start.", C: "Yes, it was a very brief memo." },
      answer: "A",
      tip: "Câu hỏi 'Do you know whether...' → suy luận thực tế (chuyến bay 6h mới hạ cánh → chắc không dự được). Loại (B)(C) lặp từ press/brief.",
      expl: "(A) giải thích rõ lý do ông Cho khó kịp tham dự."
    },
    {
      num: 20,
      question: "Who left these architectural blueprints on my desk?",
      options: { A: "Turn left at the next corner.", B: "David stopped by while you were at lunch.", C: "Yes, the blue paint looks nice." },
      answer: "B",
      tip: "WHO + trả lời gián tiếp: nêu người vừa ghé qua ('David stopped by...'). Loại (A) đồng âm left (để lại ≠ bên trái), (C) lặp 'blue'.",
      expl: "(B) ngụ ý David là người để lại bản vẽ."
    },
    {
      num: 21,
      question: "You've already booked the hotel rooms for the keynote speakers, haven't you?",
      options: { A: "I'm waiting for Ms. Lin to confirm the final headcount.", B: "The book is on the top shelf.", C: "Yes, the speakers sound very clear." },
      answer: "A",
      tip: "Câu hỏi đuôi + bẫy đồng âm kép: 'booked' ↔ 'book' (B), 'speakers' (diễn giả ≠ loa) ở (C)!",
      expl: "(A) trả lời gián tiếp là chưa đặt vì đang chờ chốt số lượng người."
    },
    {
      num: 22,
      question: "What did you think of the new warehouse layout?",
      options: { A: "It makes loading the trucks much faster.", B: "I'll lay it out on the desk.", C: "Yes, I thought about it." },
      answer: "A",
      tip: "WHAT did you think of... = hỏi Ý KIẾN/ĐÁNH GIÁ → chọn nhận xét tích cực/tiêu cực. Loại (B)(C) lặp từ lay out/thought.",
      expl: "(A) khen cách bố trí mới giúp chất hàng lên xe tải nhanh hơn."
    },
    {
      num: 23,
      question: "Should I order twenty or thirty welcome folders for the seminar?",
      options: { A: "Let's get thirty just to be safe.", B: "Yes, in alphabetical order.", C: "No, I folded them already." },
      answer: "A",
      tip: "Câu lựa chọn (20 OR 30?) → loại ngay Yes/No (B)(C) + bẫy lặp từ order/folded!",
      expl: "(A) chọn 30 bộ cho chắc ăn."
    },
    {
      num: 24,
      question: "We're running low on toner cartridges for the color printer.",
      options: { A: "I placed an order with our supplier this morning.", B: "He ran a marathon last weekend.", C: "Yes, the ceiling is quite low." },
      answer: "A",
      tip: "Statement 'sắp hết mực' → chọn câu đã xử lý ('đã đặt hàng sáng nay'). Loại (B)(C) lặp từ run/low.",
      expl: "(A) xác nhận đã đặt mua thêm mực in rồi."
    },
    {
      num: 25,
      question: "Would you mind covering the reception desk during my lunch break?",
      options: { A: "Not at all—I'm free from twelve to one.", B: "The book cover is damaged.", C: "Yes, I broke my glasses." },
      answer: "A",
      tip: "Cấu trúc 'Would you mind + V-ing?' (Bạn có phiền không?) → ĐỒNG Ý trả lời 'Not at all / Of course not' (Không phiền chút nào!). Loại (B)(C) lặp từ cover/break.",
      expl: "(A) 'Không phiền chút nào — tôi rảnh từ 12h đến 1h'."
    }
  ]
};
