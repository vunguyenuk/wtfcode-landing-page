# WTFCode landing

Trang tĩnh, không cần build. Vercel đọc thẳng `index.html` ở gốc repo.

- `index.html`, `media/` — site được deploy
- `_bmad-output/` — brief, trigger map, design direction
- `archive/` — mockup cũ (không deploy)
- `references/` — bản capture site Ninku của sếp (không deploy)
- `tools/site-server/` — server tĩnh để chạy local (không deploy)

## Deploy Vercel
Import repo trên vercel.com, Framework Preset: Other, giữ mặc định rồi Deploy.

## Chạy local
`python3 -m http.server 8095` rồi mở http://localhost:8095
