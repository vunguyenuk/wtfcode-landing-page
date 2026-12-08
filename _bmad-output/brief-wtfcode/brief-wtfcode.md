---
title: "WTFCode — Product Brief (dựng lại từ website)"
template: brief
status: draft
created: "2026-12-07"
updated: "2026-12-07"
sources:
  - ../../wtfcode-dev-2026-12-05T01-30-33-155Z/index.html
  - "Figma uWBBcomXH6YD604F0odwOF — WTFCode landing page review (BMad), F1–F24"
---

# WTFCode — Product Brief (dựng lại từ website)

> Bản brief này được dựng ngược từ nội dung trên wtfcode.dev (bản capture ngày 05/12/2026). Mọi câu ghi "theo website" là lời nhà sản xuất tự nói, chưa được kiểm chứng độc lập. Những chỗ suy luận thêm đều được gắn tag `[ASSUMPTION]`.
>
> **Người đọc:** designer thiết kế lại landing page. Brief này là nền để viết Trigger Map, UX Audit và Website Design.

## Executive summary
<!-- open -->

WTFCode là app chạy trên Mac, đặt cạnh editor và agent AI mà kỹ sư đang dùng. Nó giúp họ theo dõi, chạy thử và review code do agent viết trước khi merge. WTFCode không viết code: nó biến câu "Done, build passes" của agent thành thứ có thể kiểm chứng, bằng Watch mode, Run all cho repo nhiều stack, các lớp kiểm tra deterministic và review theo requirement. Tất cả chạy trên máy, code không rời khỏi máy.

Người dùng chính là kỹ sư bấm merge code do agent viết hằng ngày và chịu trách nhiệm khi nó hỏng. Điểm khác biệt là nguyên tắc "phần tính được thì tính, AI chỉ giải thích", kết hợp với việc gom mọi stack về một app. Với landing page, câu chuyện có sức nặng nhất là ví dụ "thẻ bị từ chối vẫn thành đơn hàng": nó cho thấy vấn đề và lời giải chỉ trong một khung hình.

## Problem
<!-- open -->

**Bản nháp từ website:**

- Agent AI (Claude Code, Codex…) viết code nhanh hơn bất kỳ ai, nên kỹ sư giao việc cho agent rồi chuyển sang task tiếp theo. Kết quả là cùng lúc có nhiều PR mở, và kỹ sư chỉ đọc lướt phần tóm tắt thay vì đọc code (theo thư founder).
- Câu "Done, build passes" của agent không phải là bằng chứng. Ví dụ trên website: agent nói đã "simplify checkout", build xanh, nhưng đã xoá mất đoạn kiểm tra `authorization.approved`, nên một thẻ bị từ chối vẫn có thể thành đơn hàng đã đặt.
- Hiện trạng: muốn kiểm tra một thay đổi chạm vào nhiều stack (iOS, web, Kotlin API, Rust) thì phải mở nhiều IDE cùng lúc (JetBrains, Xcode, Android Studio, VS Code) và mỗi stack một terminal.
- Cái giá phải trả: người merge chịu trách nhiệm ("my name's on the merge"), còn agent thì không bị gọi dậy lúc 3 giờ sáng. Nút thắt bây giờ không còn là tốc độ, mà là **độ đúng**.

## Solution
<!-- open -->

**Bản nháp từ website.** Đây là app desktop cho **Mac** (Apple silicon, macOS 12+), chạy **bên cạnh** editor và agent mà người dùng đang có, không thay thế chúng.

| Khả năng | Làm gì cho người dùng |
|---|---|
| **Watch mode** | Theo dõi Claude Code hoặc Codex từ bất kỳ terminal nào. Mỗi edit hiện ngay cạnh bước đã tạo ra nó, nên có thể dừng agent ở bước sai đầu tiên. |
| **Run all + Superlog** | Đọc manifest để tự tìm mọi project trong repo, khởi động tất cả cùng lúc và gộp log thành một dòng thời gian. |
| **Lớp kiểm tra deterministic** | Linter scan, warnings scan và Codemap chạy khi lưu file; tests và Find Bugs chạy trong vài phút ngay trên máy. |
| **Code review** | Đánh giá từng requirement là đạt, không đạt hay chưa rõ. Diff được đặt cạnh các hàm gọi nó và các test liên quan. Chỉ những comment bạn duyệt mới được đăng lên GitHub. |
| **IDE để đọc code** | Hỗ trợ đọc nhiều ngôn ngữ (Tree-sitter và compiler), giải thích tại chỗ hoặc dưới dạng "scene" có thể bước qua từng bước. |
| **Local-first** | Index, tìm kiếm, ghi chú review và lịch sử chat đều nằm trên Mac. Model AI dùng chính tài khoản agent bạn đã đăng nhập, hoặc Ollama / LM Studio. |

Giá theo website là $4.99/tháng hoặc $49.99/năm, hai gói có cùng tính năng.

## What makes it different
<!-- open -->

**Bản nháp từ website:**

- **Không phải thêm một agent nữa.** WTFCode tự định vị là "visual sidekick": nó không viết code mà giúp bạn hiểu và kiểm tra code agent đã viết.
- **Phần tính được thì tính, không để AI đoán.** Call graph, diff và các test thay đổi đều được tính từ index và Git. AI chỉ viết phần giải thích bên trên và trích dẫn tới đúng dòng code (theo FAQ).
- **Một app cho mọi stack** thay vì phải mở nhiều IDE.
- **Code không rời máy**, có báo cáo SOC 2 Type I.
- Các lựa chọn thay thế mà website tự so sánh: IntelliJ, VS Code, Cursor, Windsurf (nay là Devin), Orca. Còn một lựa chọn nữa là chỉ đọc diff trên GitHub. `[ASSUMPTION: Đối thủ gần nhất về "review code do agent viết" có thể là CodeRabbit, Graphite và Bugbot. Website không nhắc tới các tên này, cần research.]`

## Who it serves
<!-- open -->

**Bản nháp từ website:** kỹ sư "quan tâm tới tay nghề và độ đúng của code", ngày nào cũng giao việc thật cho agent và là người bấm merge.
`[ASSUMPTION: chân dung chính là senior hoặc tech lead ở startup hay team nhỏ, làm repo nhiều stack, dùng Mac và đã trả tiền Claude Code hoặc Codex. Founder đồng thời điều hành Spartan, công ty cung cấp senior engineer cho hơn 70 startup, nên đây có thể là kênh phân phối đầu tiên.]`
Người dùng phụ: team security hoặc compliance cần duyệt công cụ trước khi cho dùng trên repo công ty (dựa trên SOC 2 và FAQ "company's repo").

## Success criteria
<!-- open -->

Website không công bố chỉ số nào ngoài con số "743 file index trong 3,3 giây". Các tiêu chí dưới đây đều là đề xuất:

| Cấp | Dấu hiệu thành công | Trạng thái |
|---|---|---|
| Sản phẩm | Người dùng bắt được ít nhất một lỗi agent gây ra trước khi merge trong tuần đầu dùng | `[ASSUMPTION]` |
| Sản phẩm | Trả phí sau khi dùng thử | `[ASSUMPTION: chưa rõ có trial không]` |
| Landing page | Tỉ lệ bấm "Download for Mac" trên số lượt xem trang của người dùng Mac | `[ASSUMPTION]` |
| Landing page | Người xem hiểu WTFCode khác agent ở đâu trong 10 giây đầu, kiểm tra bằng 5-second test | `[ASSUMPTION]` |

## Scope
<!-- open -->

**Đã có (theo website, mục "Today"):** Watch mode cho Claude Code và Codex, Superlog, Live wire, linter scan và warnings scan, live debugger cho JVM, code review và đăng comment lên GitHub, giải thích code, index local.
**Chưa có hoặc sắp có:** live debugger cho Python, Node và Go ("come next"). Chỉ có bản Mac, website không nhắc tới Windows hay Linux. Gói team chưa có trang riêng, chỉ ghi "talk to us".
**Ngoài phạm vi (theo cách định vị):** tự viết code thay agent, hay thay thế editor.

> **Ý nghĩa cho landing page:** chỉ nên hứa những gì đã có. Những gì "sắp có" phải ghi rõ là sắp có.

## Vision
<!-- open -->

Theo thư founder và trang About: trở thành "visual sidekick" mặc định của mọi kỹ sư làm việc cùng agent, nơi bạn chạy thử, quan sát và ký duyệt mọi thay đổi do agent viết. `[ASSUMPTION: hướng mở rộng sang team và tổ chức, dựa vào SOC 2 và dòng "team plan".]`

## Ghi chú cho thiết kế (chuyển cho Sally)
<!-- open -->

Concept do designer đưa ra ngày 07/12/2026:

- **Nhân vật:** một **ninja** được vẽ bằng lưới ký tự ASCII (`# % @ 8 X t :`). Mỗi ký tự nằm trong một ô vuông tối, màu cyan, teal và tím trên nền đen, có ký tự lẻ bay rời rạc quanh viền. Tham chiếu là ảnh "pixel octopus" do designer gửi.
- **Chuyển động:** nhân vật trôi và uốn lượn, các ký tự nhấp nháy hoặc đổi glyph, mép hình tan ra thành ký tự rơi.
- **Cấu trúc trang:** kể chuyện theo cuộn trang như một cuốn truyện tranh. Mỗi lần cuộn là một cảnh minh hoạ toàn màn hình, chuyển cảnh bằng mask và trượt khung, có ô chú thích nhỏ dẫn chuyện. Tham chiếu là [video "FUTURE of web design"](/Users/vunguyen/Downloads/FSave.com_Reels_Media_1143252968298736_001_1080p.mp4).

**Bằng chứng concept hợp với brand:** website hiện tại đã dùng ninja làm nhận diện. Founder viết "so we built wtfcode 🥷", và ảnh đội ngũ là chân dung ninja (`people/*-ninja.webp`). Ký tự ASCII cũng chính là "code", nên hợp với một công cụ đọc code.

**Rủi ro cần Sally giữ:**
- Trang cuộn kiểu điện ảnh dễ chôn thông điệp. Bản review cũ đã có các lỗi F2, F10 và F11 thuộc loại này. Màn hình đầu vẫn phải nói được WTFCode là gì và có nút Download, không bắt người đọc cuộn mới hiểu.
- Animation phải có chế độ `prefers-reduced-motion` và không được ẩn nội dung khi không có JS (F24).
- Ninja là ẩn dụ, nên các cảnh nên kể đúng câu chuyện sản phẩm, ví dụ ninja bắt "thẻ bị từ chối". `[ASSUMPTION: các cảnh lấy từ câu chuyện guard bị xoá]`

## Open questions
- ~~Bạn đứng ở đâu?~~ Đã trả lời: designer, thiết kế lại landing page.
- Bạn có liên hệ được với team WTFCode để kiểm chứng các tag `[ASSUMPTION]` không?
- Mục tiêu số 1 của trang mới là gì: lượt tải app, đăng ký waitlist, hay đơn hàng từ team?
- Có trial không? Có gói team không? Website chỉ ghi "team plan? talk to us".
- Hỗ trợ Windows và Linux khi nào?
