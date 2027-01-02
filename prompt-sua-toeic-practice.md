# Prompt sửa triệt để toeic-practice

Bạn là kỹ sư phần mềm làm việc trực tiếp trong repo `toeic-practice` này (web tĩnh HTML/CSS/JS, chạy trên GitHub Pages và chạy local bằng `toeic_server.py`). Hãy sửa triệt để toàn bộ lỗi dưới đây, theo đúng thứ tự ưu tiên P0 → P3. Đây là web tôi tự xây để tự học TOEIC 60 ngày (200 → 550+), người học chính là tôi, trình độ mới khoảng 200 điểm.

## Nguyên tắc bắt buộc

1. Không phá tiến độ học cũ: giữ nguyên khóa localStorage `toeic_multi_v1` và cấu trúc dữ liệu tiến độ hiện có; nếu buộc phải đổi cấu trúc thì viết migration và chứng minh dữ liệu cũ vẫn đọc được.
2. Không sửa đáp án/nội dung đề ETS trong `data/ets2026-*.js`, `data/ets2027-test*.js`, `data/ets2027-listening.js` trừ khi chứng minh được đáp án sai bằng transcript/giải thích kèm theo, và phải liệt kê riêng từng thay đổi như vậy trong báo cáo cuối.
3. Giữ nguyên kiến trúc web tĩnh, không thêm backend, không thêm thư viện nặng; mọi tính năng phải chạy được trên GitHub Pages.
4. Sửa theo từng nhóm P0, P1, P2, P3; mỗi nhóm xong thì tự kiểm tra rồi mới sang nhóm tiếp theo. Không sửa lan man ngoài danh sách này.
5. Cuối cùng báo cáo: từng lỗi đã sửa ở file nào, cách kiểm chứng, và kết quả chạy checklist nghiệm thu ở cuối prompt. Lỗi nào không sửa được phải nói rõ lý do, không được bỏ qua im lặng.

## P0 — Lỗi chặn việc học

### 1. Âm thanh phát âm từ vựng không chuẩn (quan trọng nhất)
Hiện tại `speak()` trong `assets/app-shell.js` chỉ đặt `utt.lang = "en-US"` rồi gọi `speechSynthesis.speak()`, không chọn giọng đọc cụ thể. Hậu quả: máy thiếu giọng tiếng Anh sẽ lấy giọng mặc định (thường là giọng tiếng Việt) đọc tiếng Anh sai hẳn; mỗi thiết bị nghe một kiểu; nút Nghe không có trạng thái đang đọc nên không có tiếng cũng không biết lỗi ở đâu.

Yêu cầu sửa:
- Nạp danh sách giọng từ sớm (`getVoices()` + lắng nghe `voiceschanged`, xử lý trường hợp danh sách rỗng lúc đầu).
- Chọn giọng tường minh theo thứ tự ưu tiên: giọng en-US chất lượng cao (Google US English, Microsoft Aria/Jenny/Zira bản en-US, Samantha trên Apple) → en-US bất kỳ → en-GB → giọng tiếng Anh bất kỳ → mặc định. Gán `utt.voice` cụ thể, không chỉ `utt.lang`.
- Thêm bộ chọn giọng US/UK trong trang Từ vựng, lưu lựa chọn vào localStorage (khóa riêng, không đụng `toeic_multi_v1`).
- Nút Nghe phải có trạng thái đang đọc (đổi nhãn/icon, disable tạm thời), dùng `onend`/`onerror` để khôi phục trạng thái; nếu không có giọng tiếng Anh nào trên máy thì hiện thông báo rõ ràng thay vì im lặng.
- Bấm liên tiếp nhiều từ: hủy câu đang đọc và chờ một nhịp ngắn (~80–120ms) trước khi đọc câu mới để tránh lỗi Chrome nuốt mất đầu từ.
- Tốc độ nghe chậm đổi từ 0.72x lên khoảng 0.8x cho đỡ méo âm đuôi; giữ tốc độ thường 0.92–1.0x.
- Áp dụng cùng cơ chế chọn giọng cho mọi nút loa trong web: flashcard, kiểm tra Nghe-Gõ, tra từ, đồng nghĩa ở `roadmap.html`, đọc transcript ở `listening.html`.
- Kiểm chứng với các từ dễ sai trọng âm/âm đuôi: contract, entrance, equipment, lounge, documents, supplies. Ghi trong báo cáo giọng nào được chọn trên máy kiểm tra.

### 2. Ca luyện bài tập theo chủ điểm không có đường vào (54 nhiệm vụ)
Trong `data/roadmap-200.js` có 54 nhiệm vụ dùng `action.type = "cross"` (ví dụ Ngày 1 Ca 4: 12 câu `p5_wordform`), nhưng `buildActionUrl()` trong `roadmap.html` không xử lý type này nên không sinh nút bấm; người học phải tự mò lọc đề và chỉ được 9 câu thay vì 12 như kế hoạch ghi.

Yêu cầu sửa:
- `buildActionUrl()` xử lý `cross`: tạo link sang trang luyện đề kèm tham số `cats`, `limit`, `scope`, `label` và thông tin quay về lộ trình (day, caIdx, taskId).
- Trang luyện đề nhận các tham số này, gom câu hỏi đúng dạng (`cat`) từ các bộ đề trong `scope`, đủ đúng `limit` câu, không trùng câu trong cùng một lượt; nếu một đề không đủ thì lấy thêm từ đề khác cùng scope.
- Hiển thị rõ tiêu đề buổi luyện (label), chấm đúng/sai ngay từng câu kèm giải thích như hiện tại, làm xong có nút "Hoàn thành Ca & Về Lộ trình" tick đúng nhiệm vụ và nhảy sang ca tiếp theo.
- Kiểm chứng: Ngày 1 Ca 4 bấm một nút vào thẳng đúng 12 câu từ loại; kiểm tra thêm ít nhất 3 nhiệm vụ `cross` ở các ngày khác nhau (khác dạng câu) đều vào được và đủ số câu.
- Đồng thời rà soát toàn bộ action type trong lộ trình (ets2027, scroll_lesson, scroll_lc_lesson, cross, listening, scroll_syn, reading, mistake): mọi type đều phải có đường vào hoạt động, không nhiệm vụ nào bấm vào không có gì xảy ra.

### 3. Lỗi kiến thức và lý thuyết quá mỏng
- Bài lý thuyết nghe Ngày 1 xếp `documents` vào nhóm đuôi -s đọc /z/ — sai, đúng là /s/ (âm trước là /t/). Sửa lại và rà soát các ví dụ âm đuôi khác trong toàn bộ 60 ngày.
- Ca lý thuyết ngữ pháp và lý thuyết nghe hiện chỉ có 3–4 gạch đầu dòng, đọc 3–5 phút nhưng ghi 15 phút, không ví dụ mẫu, không câu kiểm tra, ca nghe không có nút nghe. Bổ sung cho mỗi bài lý thuyết: ít nhất 3 ví dụ mẫu có dịch, 2–3 câu kiểm tra nhanh chấm ngay tại chỗ; bài lý thuyết nghe phải có nút nghe ví dụ bằng cơ chế giọng ở mục 1. Ưu tiên làm đủ cho Ngày 1–7 trước, các ngày còn lại theo cùng khuôn mẫu; nếu không bổ sung nổi nội dung thì giảm số phút ghi trong lộ trình xuống đúng thực tế thay vì để 15 phút hình thức.
- Rà soát tính đúng đắn của nội dung lý thuyết 60 ngày ở mức kiểm tra chéo: thuật ngữ, ví dụ, đáp án câu kiểm tra phải khớp nhau; chỗ nào không chắc chắn thì ghi chú lại trong báo cáo, không tự bịa kiến thức.

## P1 — Lỗi làm sai lệch việc học

### 4. Quiz phần nghe không có tiếng
Câu quiz kỹ năng nghe trong dữ liệu có trường `audioText` nhưng `roadmap.html` không render nút nghe. Thêm nút nghe cho các câu này dùng cơ chế giọng ở mục 1; câu hỏi nghe phải nghe được trước khi chọn đáp án. Đồng thời viết script kiểm tra toàn bộ 480 câu quiz: đáp án `ans` phải tồn tại trong `opts`, giải thích không mâu thuẫn đáp án, câu nghe phải có `audioText`; báo cáo mọi câu bất thường.

### 5. Điểm ước tính gây ảo giác
`getEstimatedScore()` trong `assets/app-shell.js` chỉ cộng điểm theo số nhiệm vụ đã tick, số từ đánh dấu thuộc và số bài nghe đã làm, không tính đúng/sai, lại chia cho 420 trong khi lộ trình có 411 nhiệm vụ. Sửa một trong hai cách: (a) đổi tên hiển thị thành chỉ số tiến độ, không gọi là điểm TOEIC; hoặc (b) tính điểm ước tính dựa trên tỉ lệ đúng của các đề/quiz đã làm, có ghi rõ độ tin cậy thấp khi ít dữ liệu. Không được để tick đủ nhiệm vụ là điểm tự tăng dù làm sai hết.

### 6. Trạng thái kết quả dính sang câu sau
Banner kết quả nghe đục lỗ và banner "Hoàn thành Shadowing!" còn hiển thị khi đã chuyển sang câu khác. Reset toàn bộ trạng thái kết quả khi chuyển câu/bài. Nút "+1 lượt nhại" trong shadowing chỉ được bấm sau khi đã phát audio của câu đó ít nhất một lượt, tránh bấm chay tính hoàn thành.

### 7. Không có màn hình kết thúc ngày
Học xong ca cuối của một ngày phải hiện tổng kết ngày (số ca hoàn thành, quiz đúng bao nhiêu, từ đã thuộc) và nút sang ngày tiếp theo, thay vì lặng lẽ quay vòng về Ca 1. Áp dụng cho mọi ngày, không chỉ Ngày 1.

### 8. Lệch số ngày từ vựng 60 vs 92
Dropdown trang Từ vựng chạy tới Ngày 92 (1.370 từ / 15 từ mỗi ngày) trong khi lộ trình ghi 60 ngày. Thống nhất cách trình bày: hoặc lộ trình 60 ngày học 900 từ chính và phần còn lại ghi rõ là kho từ mở rộng/ôn thêm, hoặc điều chỉnh số từ mỗi ngày; không được để hai con số mâu thuẫn nhau trên giao diện và không làm mất từ nào khỏi kho. Nhân tiện sửa: bộ đếm bước lệch nhau (14/15 so với 15/15), tiến độ "đã xem" bị reset khi vào lại từ lộ trình, và chuẩn hóa ký hiệu IPA hiển thị sang dạng quen thuộc với người học Việt Nam (ɫ → l, ɹ → r, ɝ → ɜːr) bằng lớp hiển thị, không sửa dữ liệu gốc.

## P2 — Độ bền và trải nghiệm

### 9. Audio Listening phụ thuộc nguồn ngoài, lỗi thì im lặng
Audio nghe đang trỏ tới máy chủ ngoài (zenlishtoeic.vn, Supabase, GitHub Release). Khi file audio lỗi/không tải được: hiện thông báo rõ, có nút thử lại, và tự chuyển sang đọc máy bằng giọng en-US ở mục 1 kèm nhãn "đang đọc máy thay thế". Ẩn banner nhắc mở file `Chay-TOEIC-Tu-Luu.bat` khi đang chạy trên GitHub Pages (chỉ hiện khi chạy local).

### 10. Cache bản cũ sau khi cập nhật
Sau khi push bản mới, người học vào lại vẫn thấy giao diện/dữ liệu cũ cho tới khi tải lại trang. Thêm cơ chế chống cache cho file JS/CSS/dữ liệu (tham số phiên bản theo lần phát hành) để bản mới có hiệu lực ngay, nhưng không phá tiến độ trong localStorage.

### 11. Thời lượng từng ca phải trung thực
Rà soát số phút ghi cho từng ca so với lượng nội dung thật (ví dụ nghe đục lỗ 3 câu ngắn ghi 35 phút, đồng nghĩa + quiz ghi 25 phút). Hoặc bổ sung nội dung cho xứng số phút, hoặc giảm số phút và tổng thời gian ngày xuống đúng thực tế. Mục tiêu: người học tin được con số trên lộ trình.

### 12. Kiểm tra điện thoại
Kiểm tra toàn bộ 5 trang chính ở bề rộng 360px: không tràn ngang, nút bấm đủ lớn, chữ đọc được, thanh điều hướng dưới không che nội dung, nút loa và ô nhập Nghe-Gõ dùng được bằng một tay.

## P3 — Vệ sinh repo và chống tái phát

### 13. File tiến độ và tài liệu
Thêm `.gitignore` cho `toeic-progress.json`, `toeic-progress.bak.json` và các file backup tiến độ; viết lại `README.md` (cách chạy local, cách học trên GitHub Pages, cách sao lưu/khôi phục tiến độ, cấu trúc thư mục, lưu ý tiến độ trên điện thoại và máy tính không tự đồng bộ). Không tự ý xóa file nào khỏi repo nếu chưa chắc chắn; liệt kê đề xuất xóa trong báo cáo để tôi quyết.

### 14. Script kiểm tra dữ liệu tự động
Viết `tools/validate.js` chạy bằng Node, kiểm tra và báo lỗi rõ ràng khi: file JS sai cú pháp; đề Reading/Listening thiếu câu, thiếu đáp án hoặc đáp án không nằm trong phương án; từ vựng thiếu IPA; nhiệm vụ lộ trình dùng action type không có đường vào; quiz thiếu đáp án/audioText; số câu `limit` của nhiệm vụ cross không gom đủ từ dữ liệu. Chạy script này và đính kết quả vào báo cáo cuối.

## Checklist nghiệm thu (phải chạy và báo cáo từng mục)

1. Ngày 1 đủ 7 ca: vào từng ca bằng một nút bấm từ lộ trình, học xong tick được, tự nhảy ca sau, cuối ngày hiện tổng kết + nút sang Ngày 2.
2. Ca 1: đủ 15 từ, nút Nghe đọc bằng giọng en-US đã chọn (ghi tên giọng), có trạng thái đang đọc, kiểm tra Nghe-Gõ hoạt động, gõ sai báo đáp án đúng.
3. Ca 4: vào thẳng đúng 12 câu từ loại, chấm ngay, quay về lộ trình tick đúng ca.
4. Ca 5 và Ca 7: audio phát được, chuyển câu không còn banner của câu trước, shadowing không bấm chay được.
5. Ca 6: quiz phần nghe có nút nghe và nghe được.
6. Điểm hiển thị không tăng khi chỉ tick nhiệm vụ mà làm sai bài.
7. Tiến độ cũ (trước khi sửa) vẫn còn nguyên sau khi cập nhật: nhiệm vụ đã tick, từ đã thuộc, streak không mất.
8. Mở web trên điện thoại (hoặc giả lập 360px) học được Ngày 1 không vướng giao diện.
9. `node tools/validate.js` chạy sạch, không lỗi.
10. Sau khi push, mở lại GitHub Pages thấy ngay bản mới không cần tải lại thủ công.

Báo cáo cuối bằng tiếng Việt, ngắn gọn theo từng nhóm P0–P3: đã sửa gì, ở file nào, kiểm chứng ra sao, còn tồn đọng gì. Không tuyên bố "đã sửa xong" cho mục nào chưa chạy checklist nghiệm thu tương ứng.

---

## Bổ sung quan trọng — thay thế mục 1: phát âm chuẩn từ điển (như Cambridge)

Yêu cầu của tôi: âm thanh từng từ phải chuẩn như từ điển Cambridge — người bản xứ đọc, đúng trọng âm, đúng âm đuôi, khớp phiên âm IPA hiển thị. Giọng máy speechSynthesis của trình duyệt KHÔNG đạt yêu cầu này và chỉ được dùng làm phương án dự phòng cuối cùng.

Cách làm bắt buộc:
1. Mỗi từ trong kho 1.370 từ phải có file audio người thật đọc (ưu tiên giọng US vì TOEIC chủ yếu giọng Mỹ; có thêm giọng UK nếu nguồn có sẵn và cho người học chuyển US/UK). Nguồn audio phải có giấy phép cho phép dùng lại, ví dụ bản ghi phát âm từ Wiktionary/Wikimedia Commons (qua Free Dictionary API) — ghi rõ nguồn và giấy phép trong README. Không tải/hotlink file audio của Cambridge/Oxford/Merriam-Webster vào repo public vì bản quyền; nếu tôi muốn dùng đúng file Cambridge thì tôi sẽ tự quyết định riêng với repo private.
2. Từ nào nguồn người thật không có audio: tạo file MP3 bằng giọng neural en-US chất lượng cao (một giọng cố định cho toàn bộ kho từ), lưu file vào repo, đánh dấu trong dữ liệu là audio tạo máy để sau này thay bằng bản ghi người thật. Không để từ nào chỉ dựa vào speechSynthesis lúc học.
3. Dữ liệu mỗi từ gồm: audio US, audio UK (nếu có), IPA US và IPA UK viết theo kiểu từ điển Cambridge (ví dụ contract: UK /ˈkɒn.trækt/, US /ˈkɑːn.trækt/; lounge /laʊndʒ/; furniture UK /ˈfɜː.nɪ.tʃə/, US /ˈfɝː.nɪ.tʃɚ/). IPA hiển thị phải khớp giọng đang chọn. Không hiển thị ký hiệu lạ kiểu ɫ, ɹ, ɝ của dữ liệu IPA cũ.
4. Từ đa nghĩa khác trọng âm theo loại từ (contract, record, present, entrance...) phải có audio/IPA đúng loại từ đang học trong ngữ cảnh ETS, ghi rõ loại từ trên thẻ.
5. Nút Nghe phát file audio thật; nghe chậm dùng playbackRate khoảng 0.75 giữ nguyên cao độ, không kéo méo giọng. Có trạng thái đang phát, bấm lại phát lại từ đầu, lỗi tải file thì báo rõ và mới fallback sang speechSynthesis giọng en-US đã chọn tường minh.
6. Viết script thu thập/tạo audio chạy một lần (tools/), có cache và báo cáo độ phủ: bao nhiêu từ có audio người thật US/UK, bao nhiêu từ phải tạo máy, từ nào còn thiếu. Mục tiêu độ phủ 100% từ có audio file; đính báo cáo độ phủ vào báo cáo cuối.
7. Nghiệm thu âm thanh: kiểm tra Ngày 1 đủ 15 từ (sweep, examine, lounge, exterior, furniture, shed, luggage, barrier, stairway, contract, supplies, expand, entrance, laboratory, equipment) — từng từ phát được file audio, IPA khớp giọng, trọng âm đúng; kiểm tra thêm 20 từ ngẫu nhiên ở các ngày khác và các từ đa trọng âm ở mục 4.

**Chốt giọng mặc định: US.** Mọi nút Nghe, kiểm tra Nghe-Gõ và IPA hiển thị mặc định dùng giọng/phiên âm US; UK chỉ là tùy chọn chuyển đổi trong trang Từ vựng và lựa chọn được lưu lại. Từ nào chỉ có audio UK người thật mà không có US thì tạo MP3 giọng neural en-US cho từ đó thay vì mặc định phát giọng UK.
