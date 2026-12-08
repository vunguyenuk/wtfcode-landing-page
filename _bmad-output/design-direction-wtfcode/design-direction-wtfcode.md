---
title: "WTFCode — Design Direction: Ninja ASCII"
template: design-direction
status: draft
created: "2026-12-07"
updated: "2026-12-07"
sources:
  - ../brief-wtfcode/brief-wtfcode.md
  - ../trigger-map-wtfcode/trigger-map-wtfcode.md
  - ../../wtfcode-dev-2026-12-05T01-30-33-155Z/assets/styles-BO3xq5c2.css
  - "Ảnh tham chiếu: pixel octopus (designer gửi 07/12/2026)"
  - "/Users/vunguyen/Downloads/FSave.com_Reels_Media_1143252968298736_001_1080p.mp4"
  - "/Users/vunguyen/Downloads/video.mp4 (trang studio dither 1-bit, designer gửi 07/12/2026)"
  - ../../agentmail-to-2026-12-07T02-37-19-660Z
  - ../../runner-now-2026-12-07T02-35-34-589Z
  - ../../bem-ai-2026-12-07T02-38-52-458Z
  - https://github.com/0x0funky/agent-sprite-forge
---

# WTFCode — Design Direction: Ninja ASCII

## Table of Contents
- [Context and audience](#context-and-audience): trang này phục vụ ai, phải gây cảm giác gì
- [Comp and inspiration dissection](#comp-and-inspiration-dissection): lấy gì và bỏ gì từ 2 tham chiếu
- [Taste dials and anti-patterns](#taste-dials-and-anti-patterns): các núm vặn thẩm mỹ và những điều không làm
- [Visual explorations](#visual-explorations): 3 hướng chạy được
- [Token foundation](#token-foundation): token đã chốt trong DESIGN.md
- [Open questions](#open-questions)

## Context and audience
Landing page wtfcode.dev, dạng trang kể chuyện theo cuộn. Brand gốc lấy từ [styles-BO3xq5c2.css](../../wtfcode-dev-2026-12-05T01-30-33-155Z/assets/styles-BO3xq5c2.css): nền `#000`, chữ `#f5f5f5`, accent `#2997ff`, font Geist và Commit Mono.
Người xem chính là **TG-1 Người bấm merge**, đến trang ở mức *problem aware*, với câu hỏi trong đầu: "Lại một AI tool nữa à?" ([Trigger Map](../trigger-map-wtfcode/trigger-map-wtfcode.md#customer-awareness-and-entry)).
**Cảm giác chính cần tạo:** *có một kẻ canh gác đang nhìn thấy thứ mà bạn bỏ lỡ.* Cảm giác này phục vụ Ưu tiên 1 (lỗi vô hình) và Ưu tiên 2 (khoảnh khắc lỗi bị bắt).

## Comp and inspiration dissection
| Nguồn | Lấy | Bỏ | Vì sao |
|---|---|---|---|
| **Ảnh pixel octopus** | Lưới ô vuông tối, mỗi ô một glyph · bảng màu cyan, teal, tím · ký tự lẻ bay quanh viền, mép tan dần · xúc tu uốn lượn | Hình con bạch tuộc | Glyph chính là "code", nên hợp với một công cụ đọc code. Xúc tu được chuyển thành **dải khăn ninja bay theo gió** |
| **Video "FUTURE of web design"** | Mỗi lần cuộn là một cảnh toàn màn hình · chuyển cảnh bằng mask và trượt khung · ô chú thích nhỏ dẫn chuyện · đúng một màu tín hiệu trên nền trung tính | Tông đỏ chủ đạo, nét khắc gỗ (trừ hướng B), cuộn rất chậm và nhiều cảnh | Cách chuyển cảnh kể được câu chuyện "thẻ bị từ chối" theo từng nhịp. Nhưng thông điệp phải hiện ngay ở màn hình đầu |
| **Ninja của brand** (`people/*-ninja.webp`) | Ninja là nhận diện sẵn có | Phong cách ảnh 3D AI | Giữ ý nghĩa ninja, đổi cách thể hiện sang ASCII |
| **video.mp4: trang studio** (thêm 07/12) | Bố cục gọn kiểu app · chữ nhỏ, giọng tài liệu · chuyển động nhẹ, có chủ đích | Minh hoạ dither đơn sắc, nền sáng, tông xanh rêu | Designer xác nhận: thích **cách bố trí gọn**, không lấy phong cách minh hoạ |
| **bem.ai** | Lưới ô pixel trắng trên nền navy tối · đúng **một** màu nhấn xanh · nhãn mono viết hoa (`01 INPUT`) · đường dẫn dữ liệu có toạ độ | Headline quá to, bảng số liệu dày | Chứng minh một lưới pixel đơn sắc + một màu nhấn đủ sức làm hero cho dev tool |
| **agentmail.to** | Một vật thể màu duy nhất trên nền tối · nhãn toạ độ `{0.4, 0.1}` quanh vật thể · hoạ tiết icon mờ lặp ở nền | Màu cam, mô hình 3D giấy | Nhãn toạ độ là cách "chú thích bằng máy" hay cho ô caption của ninja |
| **runner.now** | Sidebar điều hướng trái cố định · nội dung ghim khi cuộn (cảnh đứng yên, nội dung đổi) · danh sách bước đánh số 1-2-3 · nền có nhiễu hạt | Tông nâu đỏ, font serif | Cách ghim cảnh khi cuộn chính là khung kể chuyện mình cần, mà không cần nhiều màn hình trống |
| **agent-sprite-forge** (repo MIT) | Quy trình: duyệt 1 ảnh tĩnh nhân vật → mỗi hành động một clip image-to-video → tách nền, lặp vòng, xuất khung hình | Phần xuất cho game engine; nhánh codeart2d (vẽ bằng code) | Giải bài toán "ai vẽ dáng ninja": AI tạo dáng thật (rình, chém, tan), rồi engine web đổi từng khung sang glyph/dither. Cần key OpenAI, fal, xAI hoặc BytePlus, và có tốn phí |

## Taste dials and anti-patterns
Đã chốt cùng hướng A ngày 07/12/2026, cập nhật sau khi có thêm tham chiếu:

| Núm vặn | Đề xuất | Ghi chú |
|---|---|---|
| Visual Density | 2/5 ở phần chữ, 4/5 ở phần nhân vật | Chữ thoáng, nhân vật dày đặc glyph |
| Màu nhân vật | **2 họ màu: teal + tím** | Theo ảnh octopus. Bỏ sky, ice, orchid, magenta |
| Giọng bố cục | Gọn, sạch, kiểu tài liệu kỹ thuật | Lưới 4/8, hairline, label mono, code block thật, feature list đánh số (agentmail, bem, runner) |
| Layout Variance | Bất đối xứng: chữ bên trái, nhân vật lệch phải, tràn mép | Giống bố cục trong video |
| Motion Intensity | 3/5: khăn bay, glyph nhấp nháy, mép tan. Riêng cảnh "bắt lỗi" lên 5/5 | Có chế độ giảm chuyển động: một khung tĩnh |
| Surface | Lạnh và tối: nền `#040607` hơi ngả xanh, **toàn trang** | Không có section nền sáng |
| Border vs. Shadow | Không đổ bóng. Ô glyph là "viền" duy nhất | |

**Không làm:**
- Gradient tím–xanh kiểu AI mặc định.
- Thẻ bo góc giống hệt nhau xếp lưới.
- Hiệu ứng ma trận chữ rơi kiểu *The Matrix*: quá sáo mòn.
- Ninja múa kiếm cho đẹp mà không kể chuyện gì.
- Ẩn nội dung chờ JavaScript chạy.
- Video autoplay có tiếng.

## Visual explorations
File chạy được: [hero-ninja-ascii.html](mockups/hero-ninja-ascii.html), bản đã chốt (lịch sử thử nghiệm nằm ở `.working/`). Có 3 hướng × 3 trạng thái (Idle, Strike, Dissolve) × Desktop và Mobile, kèm nút giảm chuyển động.

| Hướng | Tính cách | Lấy từ |
|---|---|---|
| **A · Neon Glyph** | Ô glyph cyan, teal, tím phát sáng trên nền đen. Lỗi agent là cụm ký tự đỏ duy nhất | Sát ảnh octopus nhất |
| **B · Ink & Signal** | Nền giấy ngà, ninja bằng ký tự mực đen, khăn và lỗi màu đỏ tín hiệu, ô chú thích truyện tranh | Ảnh octopus kết hợp tinh thần của video |
| **C · Terminal Mono** | Đúng token brand hiện tại: glyph trắng xám, khăn và mắt xanh #2997FF | Brand gốc |

**Quyết định (07/12/2026): chọn A · Neon Glyph.** Hai hướng còn lại bị loại: B rời khỏi brand tối, C quá nhạt.
Sau khi chọn đã sửa thêm: ở mobile, ninja và ô chú thích được dời xuống dưới nút để không đè lên chữ.

**Tinh chỉnh (07/12/2026, sau khi có thêm tham chiếu): A · Neon Glyph 2 màu.** Designer chốt 3 điều:
1. Ninja chỉ có 2 màu như tham chiếu ban đầu. `[ASSUMPTION: "video ban đầu" là ảnh pixel octopus (teal + tím). Mockup có nút đổi sang Đỏ + Kem nếu ý là video "FUTURE of web design".]`
2. Toàn bộ landing page nền tối.
3. Từ 3 site, chỉ lấy cách bố trí: gọn, sạch, hợp với engineer, cả cách trình bày code lẫn animation tính năng.

Mockup toàn trang: [landing-ninja-2tone.html](mockups/landing-ninja-2tone.html). Gồm hero tự lặp cảnh bắt lỗi, dải "Runs beside", 3 tính năng có panel chạy, code block diff `authorization.approved`, khối "On your Mac / Never" và CTA cuối. Đã kiểm tra ở 1440 và 390: không lỗi console, không tràn ngang.

Đã tự kiểm tra: không có lỗi console, không tràn ngang ở cả desktop (1360) lẫn mobile (390). Hai điều chưa được kiểm tra: độ mượt trên máy yếu, và cảm nhận thật của người xem.

## Token foundation
Xem [DESIGN.md](DESIGN.md). Tóm tắt:
- Nền `#040607` cho toàn trang, chữ `#eafcff`, CTA màu teal `#5eead4`.
- Ninja chỉ 2 họ màu: teal (`ninja-a*`) và tím (`ninja-b*`). Đề xuất: teal nghĩa là "tính ra", tím nghĩa là "AI viết", dùng lại cho tag trong UI.
- Quy tắc bố cục (lưới 4/8, hairline, feature list, code block) nằm ở mục Layout của DESIGN.md.
- Đỏ `#ff5a5f` chỉ dành cho lỗi agent.
- Font Geist kết hợp Geist Mono.
- Đã đo tương phản, tất cả đều đạt AA (thấp nhất 6.6 : 1).

Sẵn sàng cho bước Website Design.

## Open questions
- **CTA đổi từ xanh `#2997ff` sang teal `#5eead4`:** đây là thay đổi màu brand, cần team WTFCode đồng ý. Người kiểm tra: designer. Xem lại trước khi làm Website Design.
- Ninja hiện được vẽ bằng code (tạo hình theo thủ tục). Bản thật có cần illustrator vẽ dáng ninja riêng rồi chuyển sang ASCII không? Có thêm lựa chọn thứ ba: dùng agent-sprite-forge tạo dáng bằng AI (cần API key và tốn phí), rồi đổi từng khung sang glyph.
- Ý "teal là tính ra, tím là AI viết" có nên thành quy tắc chính thức không? Người kiểm tra: designer.
