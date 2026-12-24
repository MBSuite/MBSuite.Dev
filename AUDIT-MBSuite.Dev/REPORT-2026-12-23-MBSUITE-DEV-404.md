# REPORT 2026-12-23 — mbsuite.vercel.app 404 (/pricing, /help, /terms, /privacy)

> ขอบเขต: เฉพาะ MBSuite.Dev (`mbsuite.vercel.app`) ตามคำสั่งเจ้าของ 2026-12-23
> หลักฐาน: `evidence/{pricing,terms,privacy,help}-2026-12-23.png` (ถ่ายจาก browser จริงหลัง deploy)

## อาการ

เปิด URL ตรงได้ `404 NOT_FOUND` ของ Vercel (ไม่ใช่หน้า 404 ของแอป):

```
/terms     404
/help      404
/pricing   404
/privacy   404
/features  404
```

`/`, `/articles`, `/documents`, `/guide`, `/marketplace`, `/brochure` = 200

## สาเหตุ

- แอปเป็น React SPA (static) ที่ Vercel: path ที่ไม่มีไฟล์จริงจะ 404 เว้นแต่มี rewrite
- Vercel project ไม่มี rewrite สำหรับ `/features`, `/pricing`, `/help`, `/terms`, `/privacy`
- `00-PRODUCTS/MBSuite.Dev/vercel.json` ถูก `.gitignore` (`00-PRODUCTS/`) จึงไม่ถูก deploy จาก repo นี้
- **เนื้อหาไม่ได้หาย** — route และเนื้อหาทั้ง 5 อยู่ใน source (`src/App.tsx`, `src/components/InfoPages.tsx`, `Pricing.tsx` ฯลฯ) และอยู่ใน deployed bundle

## การแก้ที่ทำ (ฝั่ง code — commit `a1658f0`)

เปลี่ยน routing เป็น hash-based (`src/route.ts` + `App.tsx` state/hashchange + ลิงก์ทุกจุดเป็น `#/...`)

## ยืนยันหลัง deploy (2026-12-23)

- live home เสิร์ฟ `assets/index-HJwBwBUX.js` = ตรงกับ build ในเครื่อง (deploy ล่าสุดมีโค้ด hash routing แล้ว)
- live JS มี `#/pricing`, `#/terms`, `#/privacy`, `#/help`
- คลิก link ใน footer จริงบน live site:

| คลิก | URL หลังคลิก | h1 ที่แสดง | ภาพ |
|---|---|---|---|
| Pricing | `#/pricing` | ถ้าเริ่มใช้ จะเสียค่าใช้จ่ายเท่าไหร่ | `evidence/pricing-2026-12-23.png` |
| Terms | `#/terms` | ข้อกำหนดการให้บริการ | `evidence/terms-2026-12-23.png` |
| Privacy | `#/privacy` | นโยบายความเป็นส่วนตัว | `evidence/privacy-2026-12-23.png` |
| Help & Support | `#/help` | ช่วยเหลือและสนับสนุน | `evidence/help-2026-12-23.png` |

## คงค้าง / ข้อจำกัด

- URL แบบ path ตรง (`https://mbsuite.vercel.app/terms`) ยังได้ 404 จาก Vercel ตามธรรมชาติของ hash routing
- ถ้าต้องการให้ path ตรงใช้ได้ด้วย ต้องเพิ่ม rewrite ใน Vercel Dashboard (project `mbsuite`) หรือที่ project root ที่ถูก deploy จริง:
  `{ "source": "/(.*)", "destination": "/index.html" }` หรือราย path 5 ตัว

## เพิ่มเติม 2026-12-23: DecisionStrip ชนขอบซ้าย/ขวา

- อาการ: การ์ด "ไม่ต้องตัดสินใจตอนนี้ก็ได้ …" ชนขอบ viewport ทั้งสองข้าง (วัดที่ 390px: ซ้าย 0 → ขวา 375)
- สาเหตุ: `.decision-strip` ถูก render นอก `content-wrap` และมีแค่ `margin-block` ไม่มี margin ด้านข้าง
- แก้ (commit `9415b72`): `inline-size: min(1200px, calc(100% - 48px)); margin-inline: auto;`
- ตรวจหลังแก้ 320/390/768/1280px: gutter 24px ด้านข้าง, กว้างสุด 1200px กลางจอ, ไม่มี horizontal scroll
- หลักฐาน: `evidence/decision-strip-390-after-2026-12-23.png`

## ตรวจซ้ำ 2026-12-24 (หลัง deploy `index-C4it1rbm.js` / `index-DWdj_4Cm.css`)

- live bundle ตรงกับ commit ล่าสุดแล้ว: มี `#/pricing`, `.decision-strip{inline-size:min(1200px,100% - 48px);margin-inline:auto}`, title effect ใน LegalShell
- 15 route ตัวแทน (home, features, pricing, marketplace, documents, documents/products, terms, privacy, help, guide, brochure, articles, article slug, doc slug, nope) render ครบ · **0 console error**
- `document.title` ถูกต้องทุกหน้า (terms/privacy/help/nope ไม่ค้าง title เก่า)
- Header CTA: home `#choose-app`, marketplace `#/` (บั๊ก `93f8952` หายแล้ว)
- คลิก nav จริง: Pricing, Terms, Privacy, Help & Support, Features → ไป `#/...` ถูกทุกตัว
- DecisionStrip ที่ 320/390/768/1280: gutter 24px (1280 = 33px กลางจอ) · ไม่มี horizontal scroll ทุกขนาด
- Mobile menu ☰ ที่ 390px: เปิดได้ 7 ลิงก์
- ยังเหมือนเดิม: URL แบบ path ตรง (`/terms`, `/help`, `/pricing`, `/privacy`, `/features`) = 404 จาก Vercel ตามธรรมชาติของ hash routing

## อัปเดต 2026-12-24 — แก้ปัญหา SEO/path ตรงให้จบ

- สาเหตุที่ยัง 404: Vercel ตอบ 404 ก่อน SPA (host ไม่มี rewrite ให้ path เหล่านี้) — แก้โค้ด React อย่างเดียวไม่พอ
- แก้ 2 ชั้น:
  1. `vercel.json` → `{ "source": "/(.*)", "destination": "/index.html" }` (catch-all SPA fallback; ไฟล์จริงใน `public/` / `assets/` ยังเสิร์ฟก่อน)
  2. `src/route.ts` + `src/App.tsx` + ลิงก์ทั้งหมด → กลับมาใช้ **path ตรง** เป็นหลัก, ยังรองรับ `#/...` เก่า
- ทดสอบบน dev server (SPA fallback จำลอง Vercel): 15 path ตรง render ครบ, title ถูก, 0 console error; hash เก่า `#/pricing` ยังใช้ได้; anchor `#choose-app` ไม่เปลี่ยน route
- **ยังรอพี่ฆัง push + deploy** เพื่อให้ rewrite กับโค้ดใหม่ขึ้น live → หลัง deploy `/terms`, `/help`, `/pricing`, `/privacy`, `/features` ตรง ๆ จะได้ 200 ไม่ใช่ 404

## ปิดงาน 2026-12-25

- ✅ ปิด F-14 / 404 path ตรง: commit `ac007ed` (`vercel.json` catch-all + path routing + hash Compat) — ทดสอบ dev server 15 path + hash เก่า + anchor ผ่าน, 0 console error · **รอ deploy**
- ✅ ปิด DecisionStrip edge collision (`9415b72`) — deploy แล้ว 2026-12-24
- ✅ ปิด Header stale CTA + legal title (`93f8952`) — deploy แล้ว 2026-12-24
- เอกสารที่ซ้ำ/ล้าหลังถูกลบ (6 ไฟล์) · ไฟล์อ้างอิงจำนวนหน้าคงไว้: `MBSuite.Dev-SITEMAP.md`
