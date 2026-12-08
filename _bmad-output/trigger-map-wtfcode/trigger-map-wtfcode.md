---
title: "WTFCode — Trigger Map"
template: trigger-map
status: draft
created: "2026-12-07"
updated: "2026-12-07"
sources:
  - ../brief-wtfcode/brief-wtfcode.md
  - ../../wtfcode-dev-2026-12-05T01-30-33-155Z/index.html
---

# WTFCode — Trigger Map

> Bản nháp nhanh (chế độ fast). Nguồn mạnh nhất là **6 câu FAQ trên website**: đó là những câu kỹ sư thật đã hỏi trước khi tin dùng, theo lời chính website. Mọi suy luận khác đều được gắn tag `[ASSUMPTION]`.

## Table of Contents
- [Business goals](#business-goals): mục tiêu đo được
- [Product focus](#product-focus): bản đồ này xoay quanh cái gì
- [Target groups](#target-groups): ai phải đổi hành vi
- [Driving forces and triggers](#driving-forces-and-triggers): họ muốn gì, sợ gì, khi nào
- [Customer awareness and entry](#customer-awareness-and-entry): họ đến trang với tâm thế nào
- [Trigger map diagram](#trigger-map-diagram): sơ đồ
- [Impact priorities](#impact-priorities): landing page phải phục vụ điều gì trước

## Business goals

**Tầm nhìn:** mỗi kỹ sư làm việc cùng agent đều merge code mà họ giải thích được.

| ID | Mục tiêu | Thước đo |
|---|---|---|
| **BG-1 — Lượt tải từ đúng người** | Tăng số kỹ sư dùng Mac tải app từ landing page | Tỉ lệ bấm Download / số lượt xem trên Mac `[ASSUMPTION: chưa có số nền]` |
| **BG-2 — Từ dùng thử thành trả phí** | Người tải app chọn gói tháng hoặc năm | Tỉ lệ trả phí sau lần chạy đầu `[ASSUMPTION]` |
| **BG-3 — Lọt qua vòng duyệt công ty** | Được phép dùng trên repo công ty | Số lượt xin report SOC 2, số lượt hỏi gói team `[ASSUMPTION]` |

`[ASSUMPTION: BG-1 là mục tiêu số 1. Designer chưa chốt, cần hỏi team WTFCode.]`

## Product focus

Landing page wtfcode.dev, cửa vào duy nhất để tải app WTFCode cho Mac. Ngoài phạm vi: onboarding trong app, docs và trang billing.

## Target groups

| Hạng | Nhóm | Họ là ai | Vì sao quan trọng |
|---|---|---|---|
| **TG-1 Primary** | **Người bấm merge** | Senior hoặc tech lead, ngày nào cũng giao việc thật cho Claude Code hoặc Codex, cùng lúc mở nhiều PR, tên mình gắn vào từng lần merge | Là người tải app và trả tiền (BG-1, BG-2) |
| **TG-2 Secondary** | **Người làm repo nhiều stack** | Kỹ sư full-stack hoặc mobile, mở song song 3–4 IDE (Xcode, Android Studio, JetBrains, VS Code) để kiểm tra một thay đổi | Lý do thứ hai để tải app, kể cả khi họ chưa dùng nhiều agent (BG-1) |
| **TG-3 Gatekeeper** | **Người duyệt bảo mật** | Security, compliance hoặc CTO, quyết định công cụ nào được chạm vào repo công ty | Có thể chặn cả TG-1 (BG-3) |

`[ASSUMPTION: nhóm tuổi nghề và quy mô công ty của TG-1 suy ra từ thư founder và trang About, chưa có dữ liệu người dùng thật.]`

## Driving forces and triggers

### TG-1 — Người bấm merge
| | |
|---|---|
| **(+) Muốn** | Vẫn nhanh nhờ agent mà không phải đánh cược · Giải thích được mọi dòng mình merge ("can I explain what happens when the bank says no?") · Được coi là người có tay nghề, không phải người "chỉ prompt" · Bắt lỗi agent ngay ở bước sai đầu tiên, không đợi tới bản tóm tắt |
| **(−) Sợ** | Bị gọi dậy lúc 3 giờ sáng vì một lỗi mình đã merge · "My name's on the merge": bị trách vì code mình không viết · Lời giải thích của AI lại là AI bịa (FAQ: "How do I know an explanation is right?") · Thêm một công cụ nữa phải học (FAQ: "Why not just read the diff?") |
| **Khoảnh khắc kích hoạt** | Lúc nhìn thấy 3 PR do agent mở mà chỉ kịp đọc lướt tóm tắt · Lúc agent báo "Done, build passes" cho một thay đổi chạm vào thanh toán · Ngay sau một sự cố production do code agent viết `[ASSUMPTION]` |

### TG-2 — Người làm repo nhiều stack
| | |
|---|---|
| **(+) Muốn** | Thấy toàn bộ một thay đổi như một ứng dụng duy nhất · Một dòng thời gian log từ iPhone tới Rust service |
| **(−) Sợ** | Máy chậm vì quá nhiều IDE · Công cụ không theo kịp monorepo (FAQ: "Will it keep up with our monorepo?") |
| **Khoảnh khắc kích hoạt** | Lúc agent sửa cùng lúc iOS, web và API trong một PR |

### TG-3 — Người duyệt bảo mật
| | |
|---|---|
| **(+) Muốn** | Nói "có" mà không phải gánh rủi ro · Có giấy tờ để nộp lên trên |
| **(−) Sợ** | Code công ty bị gửi lên server lạ hoặc bị dùng để train (FAQ: "Where does my code go?") · AI tự đăng nội dung lên PR (FAQ: "Who decides what gets posted?") |
| **Khoảnh khắc kích hoạt** | Lúc một kỹ sư trong team xin cài công cụ mới |

## Customer awareness and entry

| Nhóm | Mức nhận thức khi tới trang | Tâm thế lúc mở trang | Phản đối cần gỡ trước tiên |
|---|---|---|---|
| TG-1 | **Problem aware**: đã thấy agent làm sai nhưng chưa biết có loại công cụ này | "Lại một AI tool nữa à?" | "Đây không phải thêm một agent. Nó kiểm tra agent." |
| TG-2 | **Problem aware**: chịu khổ vì nhiều IDE nhưng coi đó là chuyện bình thường | "Mình đã có IntelliJ rồi" | "Không thay editor. Nó chạy bên cạnh editor." |
| TG-3 | **Solution aware**: biết các loại công cụ AI cho code, cảnh giác sẵn | "Code đi đâu?" | "Code không rời máy. Có SOC 2." |

`[ASSUMPTION: phần lớn traffic là TG-1 đến từ X, Discord và giới thiệu qua Spartan.]`

## Trigger map diagram

```mermaid
flowchart LR
  BG1[BG-1 Lượt tải đúng người] --> P[Landing page WTFCode]
  BG2[BG-2 Dùng thử thành trả phí] --> P
  BG3[BG-3 Qua vòng duyệt công ty] --> P
  P --> TG1[TG-1 Người bấm merge]
  P --> TG2[TG-2 Repo nhiều stack]
  P --> TG3[TG-3 Người duyệt bảo mật]
  TG1 --> T1p["(+) Giải thích được mọi dòng mình merge"]
  TG1 --> T1n["(−) Bị gọi lúc 3h sáng vì code agent viết"]
  TG1 --> T1n2["(−) Lời giải thích AI lại là AI bịa"]
  TG2 --> T2p["(+) Thấy cả thay đổi như một app"]
  TG2 --> T2n["(−) Công cụ không theo kịp monorepo"]
  TG3 --> T3p["(+) Nói có mà không gánh rủi ro"]
  TG3 --> T3n["(−) Code công ty bị gửi đi"]
```

## Impact priorities

| # | Động lực | Vì sao đứng hạng này | Việc thiết kế phía sau phải làm gì |
|---|---|---|---|
| 1 | **(−) "Bị gọi lúc 3h sáng vì code agent viết"** (TG-1) | Cảm xúc mạnh nhất, đúng ngay khoảnh khắc kích hoạt | Cảnh mở đầu phải khiến người xem *thấy* cái lỗi agent lặng lẽ để lọt (guard bị xoá), không chỉ đọc về nó |
| 2 | **(+) "Giải thích được mọi dòng mình merge"** (TG-1) | Là lời hứa của sản phẩm, gắn với bản sắc người làm nghề | Cảnh cao trào: lỗi bị bắt, người kỹ sư hiểu chuyện gì đã xảy ra |
| 3 | **(−) "Lời giải thích AI lại là AI bịa"** (TG-1) | Phản đối số 1 với một công cụ AI | Cho thấy phần nào do code tính ra, phần nào do AI viết |
| 4 | **(−) "Code công ty bị gửi đi"** (TG-3) | Chặn được cả TG-1 | Thông điệp local và SOC 2 phải thấy được mà không cần cuộn tới cuối trang |
| 5 | **(+) "Thấy cả thay đổi như một app"** (TG-2) | Lý do thứ hai để tải | Một cảnh phụ, đặt sau câu chuyện chính |

> **Gợi ý cho concept ninja (chuyển cho Sally):** ninja là người canh gác. Ưu tiên 1 và 2 hợp với một câu chuyện có kẻ thù vô hình (lỗi agent lặng lẽ để lọt) và khoảnh khắc ninja bắt được nó. `[ASSUMPTION]`

## Open questions
- BG-1 có đúng là mục tiêu số 1 không? Người kiểm tra: designer hỏi team WTFCode.
- Traffic thật đến từ đâu, và người xem đang ở mức nhận thức nào? Người kiểm tra: team WTFCode (analytics).
- Có câu nói thật nào của người dùng hoặc phản đối nào từ sales/support không? Bản này chỉ dựa vào FAQ do website tự viết.
