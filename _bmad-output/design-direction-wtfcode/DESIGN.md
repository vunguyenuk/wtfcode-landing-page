---
name: WTFCode · Neon Glyph 2 màu
description: Landing page WTFCode kể chuyện theo cuộn, nền tối. Ninja vẽ bằng ô glyph ASCII chỉ 2 màu (teal và tím). Bố cục gọn kiểu tài liệu kỹ thuật, học từ agentmail, bem và runner.
status: draft
updated: "2026-12-07"
colors:
  bg: '#040607'
  surface: '#0a1214'
  surface-raised: '#0f1c1f'
  line: '#1b2021'
  line-strong: '#2b3132'
  text: '#eafcff'
  text-muted: '#7fb3bd'
  text-dim: '#6c7273'
  primary: '#5eead4'
  on-primary: '#04110f'
  brand-blue: '#2997ff'
  ninja-a: '#2dd4bf'
  ninja-a-deep: '#14b8a6'
  ninja-a-hi: '#5eead4'
  ninja-a-pale: '#99f6e4'
  ninja-b: '#a78bfa'
  ninja-b-deep: '#8b5cf6'
  ninja-b-hi: '#c4b5fd'
  ninja-b-dark: '#4c3a8a'
  ninja-eye: '#f0fdfa'
  ninja-blade: '#ddd6fe'
  glyph-tile-a: '#0e2a2e'
  glyph-tile-b: '#1e1838'
  signal-bug: '#ff5a5f'
  signal-fixed: '#4ade80'
typography:
  display:
    fontFamily: Geist
    fontSize: clamp(38px, 5vw, 64px)
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.035em
  h2:
    fontFamily: Geist
    fontSize: clamp(28px, 3.2vw, 40px)
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  h3:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 500
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 400
    letterSpacing: 0.08em
    textTransform: uppercase
  code:
    fontFamily: Geist Mono
    fontSize: 13px
    lineHeight: 1.75
  glyph:
    fontFamily: Geist Mono
    fontWeight: 600
    note: 'Mỗi ô là một viên gạch đặc (khe 1.5px), glyph = 0.7 × cạnh ô nằm trên. Ô 15–16px ở desktop, 10–11px ở mobile. Code: mockups/media/glyph-ninja.js'
rounded:
  glyph: 0px
  tag: 3px
  caption: 6px
  button: 8px
  code: 12px
  panel: 14px
spacing:
  '1': 4px
  '2': 8px
  '3': 12px
  '4': 16px
  '6': 24px
  '8': 32px
  '12': 48px
  '16': 64px
  '32': 128px
  container: 1200px
  gutter-desktop: 40px
  gutter-mobile: 20px
  section-gap-desktop: 128px
  section-gap-mobile: 88px
components:
  button-primary:
    background: '{colors.primary}'
    text: '{colors.on-primary}'
    radius: '{rounded.button}'
    padding: 12px 16px
  button-ghost:
    background: transparent
    text: '{colors.text}'
    border: '{colors.line-strong}'
    radius: '{rounded.button}'
  section-head:
    layout: 'lưới 4/8: label mono bên trái, h2 bên phải'
  feature-list:
    divider: '{colors.line}'
    progress: '{colors.text}'
    duration: 7s mỗi mục
  code-block:
    background: '#06090a'
    border: '{colors.line-strong}'
    radius: '{rounded.code}'
    font: '{typography.code}'
  tag-computed:
    text: '{colors.ninja-a-hi}'
    radius: '{rounded.tag}'
  tag-ai:
    text: '{colors.ninja-b-hi}'
    radius: '{rounded.tag}'
  tag-not-met:
    text: '{colors.signal-bug}'
    radius: '{rounded.tag}'
  caption-box:
    background: '{colors.surface}'
    border: '{colors.line-strong}'
    text: '{colors.text}'
    radius: '{rounded.caption}'
    font: '{typography.code}'
---

## Brand & Style
Một kẻ canh gác được dựng từ chính code. Ninja là đám ô glyph ASCII **chỉ 2 màu**: thân và đầu màu teal, khăn, mặt nạ và đai màu tím, giống bảng màu của ảnh pixel octopus. Mọi thứ còn lại trên trang thì gọn, sạch và nói giọng tài liệu kỹ thuật, như agentmail, bem và runner. Nhân vật cùng **một cụm đỏ duy nhất** (lỗi agent để lọt) giữ toàn bộ sự chú ý.

### Cách vẽ ô (theo ảnh octopus, cập nhật sau review 07/12)
- Viên gạch là "pixel", glyph chỉ là vân trên mặt. Gạch mang màu tối của chính glyph đó.
- Màu trôi dần từng ô giữa teal và tím, không chia mảng phẳng. Thân nghiêng về teal, khăn nghiêng về tím.
- Glyph đặc `8 X # % @` ở trong, glyph nhẹ `: ; ! t o` ở mép. Khoảng 2% ô đảo màu làm điểm sáng. Mép có vài viên gạch lẻ rơi ra.
- Ninja dáng **chibi**: đầu tròn to khoảng 40% chiều cao, băng mặt tím có khe mắt sáng, 2 dải khăn bay như xúc tu.

## Colors
- `{colors.bg}`: gần đen và hơi ngả xanh. Toàn trang nền tối, không có section nền sáng.
- **Ninja** dùng đúng 2 họ màu. Họ A (teal: `ninja-a*`) cho thân và đầu. Họ B (tím: `ninja-b*`) cho khăn, mặt nạ và đai. Mỗi họ có nhiều sắc độ để tạo khối. Mắt và lưỡi kiếm là sắc rất nhạt của từng họ, không phải màu thứ 3.
- **Nghĩa của 2 màu ngoài nhân vật** (đề xuất): teal là "tính ra" (tag `computed`, kết quả từ index và Git), tím là "AI viết" (tag `AI`). Nhờ đó ninja và UI kể cùng một chuyện: phần nào máy tính được, phần nào AI giải thích.
- `{colors.primary}` (teal): CTA chính và phần nhấn của headline. Tương phản với nền: 13.7 : 1.
- `{colors.signal-bug}`: **chỉ** dành cho lỗi agent, mỗi khung nhìn tối đa một cụm. Tương phản: 6.6 : 1. Khi lỗi được bắt, cụm đỏ chuyển thành `{colors.signal-fixed}`.
- `{colors.brand-blue}` (#2997FF): màu brand cũ, chỉ giữ cho link trong ảnh chụp sản phẩm. Việc CTA dùng teal vẫn cần team WTFCode đồng ý.

## Typography
Geist cho chữ đọc, Geist Mono cho label, code, caption và glyph. Headline cỡ vừa phải, weight 500. Headline chia 2 tông: phần đầu trắng, phần sau teal (cách agentmail làm). Label luôn là mono 12px viết hoa, dãn chữ 0.08em, màu mờ.

## Layout & Spacing
Học từ 3 site tham chiếu:
- **Khung:** container 1200px. Mỗi section mở bằng lưới 4/8: label mono bên trái, h2 bên phải (agentmail). Khoảng cách giữa các section là 128px.
- **Đường kẻ mảnh thay cho thẻ:** chia nội dung bằng hairline `{colors.line}`. Rất ít thẻ, không đổ bóng (bem, runner).
- **Danh sách tính năng đánh số** 01 / 02 / 03, có thanh tiến độ chạy trên đường kẻ. Mỗi mục điều khiển một panel minh hoạ bên phải (agentmail).
- **Code block** dạng cửa sổ: tab tên file, dòng lệnh `$` riêng, số dòng, diff đỏ và xanh, cột ghi chú bên phải. Đặt trên một tấm nền có hoạ tiết chấm (agentmail).
- **Chú thích bằng máy:** nhãn toạ độ `{0.42, 0.08}` quanh nhân vật (agentmail).
- **Dải công cụ** trong một panel bo góc ngay dưới hero: "Runs beside" + chip `Local-first`, `SOC 2` (agentmail, bem).
- **Mobile:** mọi lưới về 1 cột. Chữ ở trên, nhân vật ở dưới. Ô chú thích không bao giờ đè lên chữ hay nút.

## Elevation & Depth
Không đổ bóng. Chiều sâu đến từ độ sáng của glyph và một lớp nhiễu hạt rất nhẹ (5%) trên nền.

## Shapes
Ô glyph vuông, không bo góc. Tag bo 3px, nút bo 8px, code block bo 12px, panel bo 14px.

## Components
- **Glyph figure:** có 3 trạng thái là Idle (rình), Strike (bắt lỗi) và Dissolve (chuyển cảnh). Hero tự lặp: rình, chém, "caught before merge", với chu kỳ 7,5 giây. Chế độ giảm chuyển động chỉ hiện một khung tĩnh.
- **Bug cluster:** cụm khoảng 5×3 ô màu `{colors.signal-bug}`.
- **Feature list + panel:** mỗi mục chạy 7 giây, các dòng log hiện dần cách nhau 0,65 giây. Bấm vào mục nào thì nhảy tới mục đó.
- **Code block:** gồm các tab `diff`, `tests`, `call graph`. Cột ghi chú bên phải dùng tag `computed` (teal), `AI` (tím) và `not met` (đỏ).
- **Danh sách hai cột "On your Mac / Never":** cột "Never" dùng chữ gạch ngang và màu mờ.

## Do's and Don'ts
- ✅ Chữ và nút hiện ngay khi tải trang, không chờ JS.
- ✅ Có chế độ `prefers-reduced-motion`.
- ✅ Ninja chỉ dùng 2 họ màu. Mỗi khung nhìn chỉ có một cụm đỏ.
- ✅ Code mẫu phải là code thật của câu chuyện (guard `authorization.approved`), không dùng lorem.
- ❌ Gradient tím–xanh. Section nền sáng.
- ❌ Chữ rơi kiểu Matrix.
- ❌ Lưới thẻ bo góc giống hệt nhau.
- ❌ Dùng glyph cho chữ cần đọc.
- ❌ Video autoplay. Ninja múa mà không kể chuyện.
