---
title: "WTFCode — Storyboard trang cuộn: Ninja đột nhập"
status: draft
created: "2026-12-07"
sources:
  - ../design-direction-wtfcode/design-direction-wtfcode.md
  - ../design-direction-wtfcode/DESIGN.md
  - ../trigger-map-wtfcode/trigger-map-wtfcode.md
  - "/Users/vunguyen/Downloads/FSave.com_Reels_Media_1143252968298736_001_1080p.mp4 (cấu trúc kể chuyện)"
  - ../../wtfcode-dev-2026-12-05T01-30-33-155Z/demos/ (watch-claude, monorepo, code-review, supercanvas-scene)
  - ../../wtfcode-dev-2026-12-05T01-30-33-155Z/favicon.png (mặt ninja bịt khăn)
---

# Storyboard trang cuộn: Ninja đột nhập

Prototype: [story-ninja-scroll.html](../design-direction-wtfcode/mockups/story-ninja-scroll.html).

**Ý chính:** ninja đi đúng con đường mà một thay đổi của agent đi qua hệ thống, rồi giải thích nó từng dòng. Câu chuyện là ẩn dụ cho Watch mode, Superlog và Review, không chỉ để trang trí.

**Cốt truyện theo video demo thật của landing cũ:** bạn bảo Claude Code "Cap every discount at $50 and add a test" trong app corner-shop. Agent sửa `Pricing.total()`, test qua, báo xong. Nhưng dòng 19 của `Pricing.kt` (`if (code == "BULK20" && subtotal.cents >= BULK_FROM.cents)`) cho một đơn **đúng $100** được giảm 20%, và không test nào nói đó là đúng hay sai. Tests chỉ có $50, $200, $400.

**Cấu trúc như video tham chiếu màu đỏ:** một sân khấu ghim cố định (sticky 100vh). Cuộn trang tức là chạy phim: camera zoom, lia và cắt cảnh. Mỗi cảnh có một ô chú thích nhỏ dẫn chuyện và bộ đếm `03 / 09`. Hết phim thì trang trở lại bố cục gọn (Features, Example, Security, CTA).

## 9 cảnh

| # | Cảnh | Ninja làm gì | Môi trường (UI/video thật) | Camera | Chú thích (copy trên trang) |
|---|---|---|---|---|---|
| 1 | **Watch mode** (kiêm hero) | Ló ra sau cửa sổ editor, hóng agent làm việc. Khi dòng 19 bị khoanh đỏ: chồm tới, "!" bật lên | Video `watch-pricing.mp4` (Watch mode thật, Pricing.kt) tua theo cuộn; khung đỏ "no test for exactly $100" quanh dòng 19 | Toàn cảnh → đẩy vào dòng 19 | "You ask Claude Code to cap every discount at $50. Someone is watching." → "Line 19 doesn't add up. The ninja noticed." + H1, nút Download |
| 2 | **Nhảy vào dòng 19** | Lấy đà, bật nhảy, lao vào dòng 19, vệt đỏ toé ra | Video dừng ở dòng 19 | Zoom 7× | "BULK20 starts at exactly $100, and no test checks that line. Time to go in." |
| 3 | **Hệ thống isometric** | Rơi xuống đầu hành lang | Vệt đỏ hoá thành khối pricing; zoom ngược lộ 5 khối dịch vụ isometric (storefront, gateway, pricing, ledger, control room), mặt khối là UI code thật; đường chấm của đơn $100 chạy qua | Từ dòng đỏ zoom ngược ra toàn hệ thống | "Line 19 runs deeper than one file. Inside, corner-shop is four services, guarded by agents." |
| 4 | **Đột nhập** | Lẻn dọc tường, đi theo đúng đường của đơn hàng storefront → gateway → pricing. Một agent đi tuần dừng ngay dưới chỗ ninja nép, hiện "?", rồi bỏ đi ("nothing here"). Tới pricing: soi dòng `cents >= BULK_FROM`, "!" bật lên | Agent mặc vest, kính đen đứng gác trước mỗi khối, vùng nhìn hình nón; khối đã qua sáng viền | Bám theo ninja, zoom ~1.55 | "It follows a $100 order: storefront → gateway → pricing → ledger." → "An agent sweeps the corridor. Don't move." → "Behind the guards' backs, service by service, the way the order travels." → "Pricing. There it is. $100.00 with BULK20: 20% off, and no test says so." |
| 5 | **Phòng điều khiển** | Cửa mở, ninja lẻn vào, ngồi xuống bàn có laptop | Màn hình trên tường là video `superlog.mp4` (Superlog thật): agent canh log | Toàn cảnh → đẩy vào laptop | "The agents watch the logs. Nobody reads the code." |
| 6 | **Mở laptop, gõ yêu cầu** | Hai tay đặt trên nắp, lật nắp mở (theo video stock), rồi gõ | Màn hình WTFCode · Code review · PR #12; gõ "R1 · When an order of exactly $100 uses BULK20…" rồi ↵ Review against 1 requirement | Nhìn từ trên xuống → kéo lùi | "Lid up. WTFCode is already open." → "Write what the change must do. Then review against it." |
| 7 | **Màn hình review** | (Trên màn hình) | Video `code-review.mp4` (Review thật) phủ toàn khung, tua theo cuộn | Phủ toàn khung | "Review what it does, not just the diff. Each requirement: met, not met or unclear." → "Exactly $100: unclear. No test, no written rule." |
| 8 | **Đôi mắt** | Mắt đọc dòng 17 → 18 → 19, khoá lại ở 19, nhíu mày | Cửa sổ code Pricing.kt dòng 16–24, dòng 19 đỏ | Lia ngang từ code sang mặt, cận mắt | "Reading. Line 17… 18… 19." → "Line 19. >= gives exactly $100 the 20% off. No test says it should." |
| 9 | **Đã giải thích xong** | (Trên màn hình) | Video `supercanvas-scene.mp4` (corner-shop checkout dạng scene) + bản đồ đường đi: storefront ✓, gateway ✓, pricing "? exactly $100 · no test" → "✓ test added", ledger ✓ | Phủ toàn khung → xuống Features | "Explained: every line, every caller, every service." → "Caught: BULK20 at exactly $100, untested, in pricing · discount." → "Settled before you merge. Requirement written, test added." |

Sau cảnh 9 là phần Features (01 Watch mode, 02 Run all + Superlog, 03 Review), Example và CTA. Cả hai mục đều kể tiếp cùng câu chuyện:

- **Features:** log Watch mode (read/edit Pricing.kt, "no test · BULK20 cutoff at exactly $100 · L19"), Superlog corner-shop (`total($100.00, BULK20) = $80.00`), Review PR #12 (R1, R2, R4 met; R3 exactly $100 unclear).
- **Example:** "The agent capped every discount at $50. Nobody wrote the test for exactly $100." Tab diff `total()` / tests ($50 ✓, $200 ✓, $400 ✓, exactly $100 ?) / call graph; ghi chú computed và AI tách riêng.

## Quy tắc kể chuyện

- Chỉ nhân vật là glyph: ninja (teal + tím) và agent tuần tra (xám). Môi trường (editor, module, màn hình agent, phòng, terminal, bàn phím, laptop) là UI HTML thật, đọc được như sản phẩm, đi theo cùng camera với canvas. Agent là người gác mặc vest, kính đen (glyph xám), đứng ở mép hành lang để không đè lên mặt khối. Cảnh đột nhập là isometric: dịch vụ là khối, ninja nép tường. Màu đỏ chỉ dành cho lỗi: dòng 19, dòng `cents >= BULK_FROM` trên khối pricing và chấm phản chiếu trong mắt. Nền thẻ/khối không bao giờ bị glyph xám đè lên.
- Chữ cần đọc (chú thích, code, giải thích) luôn là chữ HTML thật, không vẽ bằng glyph.
- Cảnh 1 phải có H1 và nút Download ngay khi tải trang, kể cả khi không có JS.
- Chế độ giảm chuyển động: vẫn cuộn để chuyển cảnh, nhưng bỏ nhấp nháy glyph và hạt rơi.
- Chuyển cảnh bằng cách glyph tan ra (cùng ngôn ngữ với trạng thái Dissolve).

## Rủi ro và giả định

- `[ASSUMPTION: phim dài khoảng 11 màn hình cuộn. Người dùng thật có thể bỏ ngang, nên cần nút "Skip story ↓" tới Features. Đã có trong prototype.]`
- Ninja trong prototype được vẽ bằng code, dáng còn thô. Bản thật nên có illustrator vẽ các dáng chính (hóng, nhảy, lẻn, áp tường, ngồi gõ, cận mặt), hoặc tạo bằng agent-sprite-forge rồi chuyển sang glyph.
- Dùng lại 4 video của landing cũ (Watch mode, Superlog, Code review, Explain as a scene), cắt và encode lại với keyframe dày để tua theo thanh cuộn mượt. Video không tự phát và không có tiếng.
- Mobile: cảnh 2 zoom sâu nên nhãn đỏ dòng 19 bị cắt ở mép phải, cần chỉnh khung cho portrait.
