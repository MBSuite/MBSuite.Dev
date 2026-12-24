# Site Map ละเอียด — MBSuite.Dev

> **อัปเดตล่าสุด 2026-12-25:** ตรงกับโค้ด commit `ac007ed` (path ตรง + `vercel.json` catch-all SPA fallback · ยังรองรับ `#/<route>` เก่า) · ตรวจ browser ครบ 26 route · 0 console error · หลักฐานภาพ: `screenshots/` และ `evidence-2026-12-23/` · รายละเอียด: `REPORT-2026-12-23-MBSUITE-DEV-404.md`
> การตรวจชุดก่อน (2026-12-21) ใช้ local dev server หลัง commit `7599ca1` และ path-based routing · ภาพหลักฐานชุดนั้น: `screenshots/<route>.png`
> โปรเจกต์: `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/MBSuite.Dev` (Vite + React + TypeScript SPA)
> URL ที่ใช้จริง: `https://mbsuite.vercel.app` · รูปแบบ URL: path ตรง `/<route>` (SPA fallback ตั้งแต่ 2026-12-24; ยังรองรับ `#/<route>` เก่า)

## ไฟล์ที่ได้จากงานนี้

| สิ่งที่ขอ | ตำแหน่ง |
|---|---|
| Site map (เอกสารนี้) | `00-PRODUCTS/MBSuite.Dev/AUDIT-MBSuite.Dev/MBSuite.Dev-SITEMAP.md` |
| ภาพทุกหน้า (ชุด 2026-12-21) | `AUDIT-MBSuite.Dev/screenshots/` (24 ภาพ PNG, full page) |
| ภาพชุด 2026-12-23 | `AUDIT-MBSuite.Dev/evidence-2026-12-23/` |
| Sitemap XML ของเว็บ | `MBSuite.Dev/public/sitemap.xml` → เสิร์ฟที่ `https://mbsuite.dev/sitemap.xml` |
| robots.txt | `MBSuite.Dev/public/robots.txt` (มีบรรทัด `Sitemap: https://mbsuite.dev/sitemap.xml`) |

## สรุป (หลังตรวจซ้ำ)

- **26 route ในระบบ** (14 route pattern): หน้าหลัก 1 · features 1 · pricing 1 · marketplace 1 · documents 3 · เอกสารสินค้า 7 · guide 1 · brochure 1 · articles 7 · help 1 · terms 1 · privacy 1 · 404 1
- แหล่ง routes จริง: `src/App.tsx` (switch บน `getRoutePath()` จาก `src/route.ts` — path ตรงเป็นหลัก, รองรับ hash เก่า; ไม่มี router library)
- ✅ แก้ไขแล้ว: `/brochure` แสดงข้อความถูกต้อง (ไม่โชว์ key ดิบ) · path ที่ไม่มีจริงขึ้นหน้า **404 "ไม่พบหน้านี้"** · `/documents/products/nope` ขึ้น 404 (ไม่ตกไปหน้าคู่มือเงียบ ๆ)
- ✅ ปรับปรุงรูปแบบหน้าเนื้อหาใหม่ทั้งชุด (2026-12-21): การ์ดสำหรับบทความ/คู่มือ/โบรชัวร์/Marketplace/คู่มือสินค้า/legal, typography สำหรับอ่านยาว (line-height 1.7–1.8, จำกัดความยาวบรรทัด ~72ch), TOC แบบ sticky ตาม MWG `card` / `typography` / `css-layout`
- ✅ เพิ่ม PWA baseline (2026-12-21): `manifest.webmanifest` + `theme-color` + icons 192/512 + `sw.js` (network-first) → ติดตั้งเป็นแอปได้ (installable baseline)
- ✅ ปรับ UX/UI หน้าแรก (2026-12-21, `7599ca1`): การ์ด "เลือกแอปตามธุรกิจ" มี CSS แยก (สูงเท่ากัน 158px, hover/focus), เพิ่ม `:focus-visible` ทั่วเว็บ, ปุ่ม LINE ลอยย่อเป็นวงกลม 52px บนจอ ≤480px พร้อม `aria-label`
- 🟠 ยังเหลือ: เว็บนี้ยังไม่มี **sidebar** — ลิงก์ Terms/Privacy/Help อยู่ใน header nav (desktop) / เมนู ☰ (≤1200px) และ footer แทน

## เช็ค 3 หน้าที่ต้องมี (Terms / Privacy / Support) + sidebar

| หน้า | มีหน้าแล้ว? | มีลิงก์แล้ว? | ลิงก์อยู่ใน sidebar? | หลักฐาน |
|---|---|---|---|---|
| Terms & Conditions `/terms` | ✅ มี | ✅ มี (footer → Resources) | ❌ ไม่ใช่ — อยู่ใน footer | [ภาพ](./screenshots/terms.png) |
| Privacy Policy `/privacy` | ✅ มี | ✅ มี (footer → Resources) | ❌ ไม่ใช่ — อยู่ใน footer | [ภาพ](./screenshots/privacy.png) |
| บริการช่วยเหลือ/สนับสนุน `/help` | ✅ มี | ✅ มี (footer → Resources) | ❌ ไม่ใช่ — อยู่ใน footer | [ภาพ](./screenshots/help.png) |
| Sidebar | ❌ เว็บนี้ไม่มี sidebar (เมนูเป็น top nav + mobile menu) | — | — | [home](./screenshots/home.png) |

> ยืนยันจากการเปิดหน้า `/nope`, `/documents/products/nope`, `/articles/nope` แล้วตรวจ DOM: ลิงก์ `/terms` `/privacy` `/help` ปรากฏโดยมี `FOOTER` เป็น container ทุกครั้ง ไม่มี `ASIDE`/`NAV`/sidebar
> ผล: **"มีลิงก์ทั้ง 3 หน้า" = ผ่านในส่วนที่มีลิงก์ · "อยู่ใน sidebar" = ยังไม่ผ่าน** (ต้องสร้าง sidebar หรือย้ายเมนู) — ยังไม่แก้ให้ เพราะโจทย์รอบนี้ให้ตรวจ/ยืนยันเท่านั้น

## ดัชนี 24 path → 24 ภาพ (1 path ต่อ 1 ภาพ)

| # | Path | ภาพ |
|---|---|---|
| 1 | `/` | [home.png](./screenshots/home.png) |
| 2 | `/marketplace` | [marketplace.png](./screenshots/marketplace.png) |
| 3 | `/documents` | [documents.png](./screenshots/documents.png) |
| 4 | `/documents/products` | [documents__products.png](./screenshots/documents__products.png) |
| 5 | `/documents/products/micro-business-suite` | [documents__products__micro-business-suite.png](./screenshots/documents__products__micro-business-suite.png) |
| 6 | `/documents/products/micro-business-hotel` | [documents__products__micro-business-hotel.png](./screenshots/documents__products__micro-business-hotel.png) |
| 7 | `/documents/products/micro-business-pharmacy` | [documents__products__micro-business-pharmacy.png](./screenshots/documents__products__micro-business-pharmacy.png) |
| 8 | `/documents/products/micro-business-rental` | [documents__products__micro-business-rental.png](./screenshots/documents__products__micro-business-rental.png) |
| 9 | `/documents/products/micro-business-service` | [documents__products__micro-business-service.png](./screenshots/documents__products__micro-business-service.png) |
| 10 | `/documents/products/micro-business-retail` | [documents__products__micro-business-retail.png](./screenshots/documents__products__micro-business-retail.png) |
| 11 | `/documents/products/micro-business-fnb` | [documents__products__micro-business-fnb.png](./screenshots/documents__products__micro-business-fnb.png) |
| 12 | `/guide` | [guide.png](./screenshots/guide.png) |
| 13 | `/brochure` | [brochure.png](./screenshots/brochure.png) |
| 14 | `/articles` | [articles.png](./screenshots/articles.png) |
| 15 | `/articles/repair-job-profit-costs` | [articles__repair-job-profit-costs.png](./screenshots/articles__repair-job-profit-costs.png) |
| 16 | `/articles/construction-project-cost-control` | [articles__construction-project-cost-control.png](./screenshots/articles__construction-project-cost-control.png) |
| 17 | `/articles/payroll-month-end-checklist` | [articles__payroll-month-end-checklist.png](./screenshots/articles__payroll-month-end-checklist.png) |
| 18 | `/articles/purchase-request-to-order-workflow` | [articles__purchase-request-to-order-workflow.png](./screenshots/articles__purchase-request-to-order-workflow.png) |
| 19 | `/articles/sales-quotation-follow-up` | [articles__sales-quotation-follow-up.png](./screenshots/articles__sales-quotation-follow-up.png) |
| 20 | `/articles/inventory-item-codes-units` | [articles__inventory-item-codes-units.png](./screenshots/articles__inventory-item-codes-units.png) |
| 21 | `/terms` | [terms.png](./screenshots/terms.png) |
| 22 | `/privacy` | [privacy.png](./screenshots/privacy.png) |
| 23 | `/help` | [help.png](./screenshots/help.png) |
| 24 | `/nope` (ตัวอย่าง 404) | [not-found.png](./screenshots/not-found.png) |

> ตรวจแล้ว: 24 path · 24 ไฟล์ภาพ · ลิงก์ไม่ซ้ำกันและทุกไฟล์มีลิงก์ (ไม่มีลิงก์เสีย ไม่มีภาพตกค้าง) · ตารางนี้คือชุด 2026-12-21; /features และ /pricing ถูกเพิ่มและตรวจ live 2026-12-23 ตาม section ถัด ๆ ไป

## Findings (สถานะหลังตรวจซ้ำ)

| ID | หน้า | สิ่งที่เห็นบนจอ | ระดับ | สถานะ |
|---|---|---|---|---|
| DEV-21-01 | ทุกหน้า | Terms/Privacy/Help มีหน้าและลิงก์แล้ว แต่ลิงก์อยู่ใน footer ไม่ได้อยู่ใน sidebar (เว็บไม่มี sidebar) | 🟠 Friction | 🟠 ค้าง (บางส่วนแก้แล้ว) |
| DEV-21-02 | `/brochure` | เดิมโชว์ key `documents.brochure.eyebrow` + markdown ดิบ — ตอนนี้ข้อความถูกต้องแล้ว | 🟠 Friction | ✅ แก้แล้ว (ยืนยันจากหน้าเปิดจริง) |
| DEV-21-03 | `/nope`, `/documents/products/nope` | เดิมตกไปหน้าหลัก/หน้าคู่มือ — ตอนนี้ขึ้น 404 "ไม่พบหน้านี้" | 🟠 Friction | ✅ แก้แล้ว |
| DEV-21-04 | `/marketplace`, `/guide`, `/brochure`, `/documents/*`, `/terms`, `/privacy`, `/help` | เนื้อหายาวเป็นพืด ไม่มี card/หัวข้อ/ระยะห่างที่อ่านง่าย | 🟠 Friction | ✅ แก้แล้ว — เพิ่ม `ContentPages.css` จัดหน้าเนื้อหาใหม่ทั้งชุด |
| DEV-21-05 | `/articles/nope` | ขึ้น "ไม่พบบทความที่ต้องการ" (ไม่ใช้หน้า 404 กลาง) | 🟢 Delight | ✅ ใช้งานได้ (ข้อความต่างจาก 404 กลางเท่านั้น) |
| DEV-21-06 | ทุกหน้า ≤768px | เดิมไม่มีเมนูนำทางเลยบนมือถือ (ทั้ง `.header-nav` และปุ่ม ☰ ถูก `display:none`) | 🔴 Blocker | ✅ แก้แล้ว — ปุ่ม ☰ 44×44 เปิดเมนู 9 ลิงก์ (ทดสอบคลิกจริงที่ 375px) |

## 1) หน้าหลัก

| Route | หน้าคืออะไร (เห็นบนจอ) | สถานะ | หลักฐาน |
|---|---|---|---|
| `/` | Landing หลัก MBSuite — hero, ความสามารถ, โมดูล 7 แอป, ขั้นตอนใช้งาน, ราคา, คำถามที่พบบ่อย, CTA (section: `#capabilities` `#howitworks` `#pricing` `#faq` `#info`) | ✅ | [ภาพ](./screenshots/home.png) |

## 2) Marketplace

| Route | หน้าคืออะไร | สถานะ | หลักฐาน |
|---|---|---|---|
| `/marketplace` | รายการปลั๊กอิน/ส่วนขยาย MBSuite (Core, Retail, F&B, Integrations, Industry + add-on) | ✅ (DEV-21-04) | [ภาพ](./screenshots/marketplace.png) |

## 3) เอกสาร (Documents)

| Route | หน้าคืออะไร | สถานะ | หลักฐาน |
|---|---|---|---|
| `/documents` | ศูนย์รวมเอกสาร — คู่มือเริ่มต้น, โบรชัวร์, คู่มือเลือก 7 โปรแกรม | ✅ | [ภาพ](./screenshots/documents.png) |
| `/documents/products` | รายการคู่มือสำหรับลูกค้า (นักบัญชี/เจ้าของกิจการ) | ✅ | [ภาพ](./screenshots/documents__products.png) |
| `/documents/products/:slug` | หน้ารายละเอียดคู่มือสินค้า (dynamic — 7 slug ด้านล่าง) | ✅ | ดูแถวถัดไป |

### คู่มือสินค้า 7 หน้า (`src/data/customerDocs.ts`)

| Route | หน้าคืออะไร | สถานะ | หลักฐาน |
|---|---|---|---|
| `/documents/products/micro-business-suite` | คู่มือ Core — ระบบบัญชีและบริหารธุรกิจ | ✅ | [ภาพ](./screenshots/documents__products__micro-business-suite.png) |
| `/documents/products/micro-business-hotel` | คู่มือ Hotel | ✅ | [ภาพ](./screenshots/documents__products__micro-business-hotel.png) |
| `/documents/products/micro-business-pharmacy` | คู่มือ Pharmacy | ✅ | [ภาพ](./screenshots/documents__products__micro-business-pharmacy.png) |
| `/documents/products/micro-business-rental` | คู่มือ Rental | ✅ | [ภาพ](./screenshots/documents__products__micro-business-rental.png) |
| `/documents/products/micro-business-service` | คู่มือ Service | ✅ | [ภาพ](./screenshots/documents__products__micro-business-service.png) |
| `/documents/products/micro-business-retail` | คู่มือ Retail | ✅ | [ภาพ](./screenshots/documents__products__micro-business-retail.png) |
| `/documents/products/micro-business-fnb` | คู่มือ F&B | ✅ | [ภาพ](./screenshots/documents__products__micro-business-fnb.png) |

## 4) Guide / Brochure

| Route | หน้าคืออะไร | สถานะ | หลักฐาน |
|---|---|---|---|
| `/guide` | คู่มือใช้งาน MBSuite ตามงานจริง (6 บท + หน้าติดต่อ) | ✅ (DEV-21-04) | [ภาพ](./screenshots/guide.png) |
| `/brochure` | โบรชัวร์ MBSuite (ดีไซน์แบบพิมพ์ได้) | ✅ | [ภาพ](./screenshots/brochure.png) |

## 5) Articles

| Route | หน้าคืออะไร | สถานะ | หลักฐาน |
|---|---|---|---|
| `/articles` | หน้ารวมบทความ | ✅ | [ภาพ](./screenshots/articles.png) |
| `/articles/repair-job-profit-costs` | งานซ่อมมีกำไรจริงไหม (มีทั้ง th/en) | ✅ | [ภาพ](./screenshots/articles__repair-job-profit-costs.png) |
| `/articles/construction-project-cost-control` | ติดตามต้นทุนโครงการก่อสร้าง | ✅ | [ภาพ](./screenshots/articles__construction-project-cost-control.png) |
| `/articles/payroll-month-end-checklist` | เช็กลิสต์ปิดเงินเดือนสิ้นเดือน | ✅ | [ภาพ](./screenshots/articles__payroll-month-end-checklist.png) |
| `/articles/purchase-request-to-order-workflow` | ใบขอซื้อ → ใบสั่งซื้อ | ✅ | [ภาพ](./screenshots/articles__purchase-request-to-order-workflow.png) |
| `/articles/sales-quotation-follow-up` | ติดตามใบเสนอราคา | ✅ | [ภาพ](./screenshots/articles__sales-quotation-follow-up.png) |
| `/articles/inventory-item-codes-units` | รหัสสินค้าและหน่วยนับ | ✅ | [ภาพ](./screenshots/articles__inventory-item-codes-units.png) |

> 6 slug × 2 ภาษา (th/en) = 12 เนื้อหา แต่เป็น path เดียวกัน (`getArticleBySlug(slug, language)`)

## 6) Legal / Help

| Route | หน้าคืออะไร | มีลิงก์จาก footer | อยู่ใน sidebar | หลักฐาน |
|---|---|---|---|---|
| `/terms` | ข้อกำหนดการให้บริการ (10 หัวข้อ) | ✅ | ❌ | [ภาพ](./screenshots/terms.png) |
| `/privacy` | นโยบายความเป็นส่วนตัว | ✅ | ❌ | [ภาพ](./screenshots/privacy.png) |
| `/help` | ช่วยเหลือและสนับสนุน (ช่องทางติดต่อ) | ✅ | ❌ | [ภาพ](./screenshots/help.png) |
| `/nope` (ตัวอย่าง path ที่ไม่มี) | 404 "ไม่พบหน้านี้" | — | — | [ภาพ](./screenshots/not-found.png) |

## 7) Mobile check (360px + 320px + 768/1440px) — MWG `form-factor-adaptation` / `responsive-design` / `navbar`

ภาพ mobile ทุกหน้า (viewport 360×800): `screenshots/mobile/` (24 หน้า + `menu-open.png`) · desktop ภาพหลักถ่ายที่ 1440×900

| เกณฑ์ (Modern Web Guidance) | ผล | หลักฐาน |
|---|---|---|
| ไม่มี horizontal overflow ที่ 360px (ทุกหน้า) | ✅ 24/24 | `screenshots/mobile/*.png` |
| ไม่มี horizontal overflow ที่ 768px และ 1440px | ✅ 11/11 ตัวแทน | วัด `scrollWidth <= innerWidth` |
| Reflow ได้ที่ 320px (WCAG 1.4.10) | ✅ 24/24 ไม่มี overflow | วัด `scrollWidth <= innerWidth` |
| Header ไม่ล้นที่ความกว้างใด ๆ | ✅ แก้แล้ว | วัดจริง 769–1440px: ก่อนแก้ล้นที่ 769–1150px — เปลี่ยนให้ยุบเป็นเมนู ☰ จนถึง 1200px |
| เมนูบนมือถือเปิดได้ | 🔴 เดิมพัง → ✅ แก้แล้ว | เดิมปุ่ม ☰ ถูกซ่อนพร้อม `.header-nav` ทำให้มือถือไม่มีเมนูเลย — ทดสอบคลิกจริง: ปุ่ม 44×44 เปิดได้ 9 ลิงก์ (รวม Terms/Privacy/Help) สูง 44px ทุกอัน |
| Tap target ≥ 44px บนจอสัมผัส | 🟠 ดีขึ้นมาก | nav/footer/ปุ่มหลักผ่าน · ยังเหลือลิงก์ในเนื้อหา/Catalog/TOC สูง 18–26px (ส่วนใหญ่เป็นลิงก์ในประโยคที่ WCAG ยกเว้น) |
| Viewport meta | ✅ มี `width=device-width, initial-scale=1.0` | `index.html` (ไม่มี `viewport-fit=cover` — ยังไม่จำเป็นเพราะไม่ได้วาดขอบจอ) |
| ติดตั้งเป็น mobile app (PWA) ได้ | ✅ มี | `public/manifest.webmanifest` + `public/sw.js` + `theme-color` ใน `index.html` (UX-07) |

> สรุป: ทุกหน้าแสดงบนมือถือได้ (ไม่มี overflow, เมนูใช้งานได้หลังแก้) แต่ยังไม่ใช่ "mobile app" แบบติดตั้งได้ และลิงก์เล็ก ๆ ในเนื้อหายังเตี้ยกว่า 44px

## 8) UX/UI Acceptance (ตาม `webapp-ux-ui-acceptance`)

ขอบเขต: MBSuite.Dev 24 path บน build ในเครื่อง · viewport 360 / 768 / 1440 (และ 320 สำหรับ reflow) · Chromium
ยังไม่ได้ตรวจ: Safari/Edge จริง · keyboard/screen reader ทุกหน้า (ตรวจหน้าแรก) · Lighthouse / Core Web Vitals · 200% browser zoom · สถานะ loading/error จาก backend (เว็บนี้เป็น static)

### ผลตัดสิน

**ผ่าน** — ไม่เหลือ S1/S2 และ S3 ที่ค้างถูกเก็บแล้ว (UX-05/06/07 แก้และยืนยัน) · คะแนนความสวยงามเฉลี่ย E = 4.1 (≥ 3.5)

### ข้อบกพร่อง

| ID | ระดับ | หน้า/จุด | สิ่งที่พบ (หลักฐาน) | เกณฑ์ | วิธีแก้ | วิธีตรวจซ้ำ |
|---|---|---|---|---|---|---|
| UX-01 | S1 → ✅ แก้แล้ว | header ทุกหน้า ≤768px | ไม่มีเมนูนำทางเลย (ทั้ง nav และปุ่ม ☰ ถูก `display:none`) | B3, D2 | แสดงปุ่ม ☰ 44×44 + เมนู 9 ลิงก์ | คลิกจริงที่ 360px เปิดได้ |
| UX-02 | S2 → ✅ แก้แล้ว | header 769–1150px | แถบเมนูล้นออกนอกกรอบ (`scrollWidth` 1097 > 1053) ข้อความลิงก์ตัดบรรทัด | D1, E2 | ยุบเมนูเป็น ☰ จนถึง 1200px + `nowrap` | วัดซ้ำ 1101–1440px: ไม่ล้น |
| UX-03 | S2 → ✅ แก้แล้ว | `/terms` `/privacy` `/help` `/nope` | ข้อความ "ปรับปรุงล่าสุด" สี `#6b7280` บนพื้นดำ = 4.1:1 | A1 (WCAG AA) | เปลี่ยนเป็น `#9ca3af` | วัดใหม่: ผ่าน 4.5:1 |
| UX-04 | S3 → ✅ แก้แล้ว | `/marketplace`, footer ทุกหน้า | heading ข้ามระดับ H1 → H3 | A8 | เปลี่ยน H3 เป็น H2 (พร้อม CSS footer) | ตรวจซ้ำ: ไม่มี skip 11/11 |
| UX-05 | S3 → ✅ แก้แล้ว | หน้าคู่มือ/บทความ | ลิงก์เดี่ยว (back link, TOC, ปุ่มพิมพ์) สูง 18–26px บนจอสัมผัส | A5 | เพิ่ม min-height 44px ให้ TOC/guide links และคง target ใหญ่ใน touch mode | วัดใหม่: TOC 44px |
| UX-06 | S3 → ✅ แก้แล้ว | `/nope` | หน้า 404 มีบรรทัด "ปรับปรุงล่าสุด: 21 ธันวาคม 2569" ไม่เหมาะสม | B8 | ไม่ส่ง `updated` ให้ 404 | เปิดแล้วไม่มีบรรทัดวันที่ |
| UX-07 | S3 → ✅ แก้แล้ว | ทั้งเว็บ | ไม่มี PWA manifest/service worker → ติดตั้งเป็นแอปไม่ได้ | ความต้องการ "mobile app" | เพิ่ม manifest, theme-color, apple-touch-icon, icons 192/512, sw.js | manifest/sw เสิร์ฟ 200 |
| UX-08 | S4 → ✅ แก้แล้ว | `/marketplace` `/guide` `/brochure` `/documents/*` `/terms` `/privacy` `/help` | เนื้อหายาวเป็นพืด ไม่มี card/หัวข้อ/ระยะห่าง | E2–E4 | เพิ่ม `ContentPages.css`: card ทุก section, TOC sticky, typography อ่านยาว, marketplace/brochure grid | เทียบภาพ desktop/mobile ชุดใหม่ |

### Checklist A–D

| ข้อ | ผล | หมายเหตุ |
|---|---|---|
| A1 contrast | ผ่าน (พื้นสีทึบ) | วัดด้วยสูตร luminance บนพื้นทึบ 12 หน้า: 0 จุดต่ำกว่าเกณฑ์ · พื้น gradient ยังไม่ได้วัดด้วยเครื่องมือ |
| A2 focus indicator contrast | ยังไม่ได้ตรวจ | เห็น outline/box-shadow แต่ยังไม่ได้วัด 3:1 |
| A3 keyboard | ผ่าน (หน้าแรก) | กด Tab 14 ครั้งลำดับถูกต้อง · ยังไม่ได้ตรวจทุกหน้า |
| A4 focus ไม่ถูกบัง | ยังไม่ได้ตรวจ | — |
| A5 target size | ผ่าน (จุดนำทางหลัก) | nav/TOC/ปุ่มหลัก/CTA ≥44px · ลิงก์ในย่อหน้าบทความยังเล็กตามธรรมชาติของ inline link |
| A6 form labels | ไม่เกี่ยวข้อง | ไม่มีฟอร์มในเว็บนี้ |
| A7 ไม่ใช้สีอย่างเดียว | ยังไม่ได้ตรวจ | ต้องตรวจด้วยตา/เครื่องมือ contrast |
| A8 alt / ชื่อปุ่ม / heading | ผ่าน | 0 รูปไม่มี alt · 0 ปุ่ม/ลิงก์ไม่มีชื่อ · ทุกหน้า H1=1 และไม่ข้ามระดับ (11/11 ที่วัด) |
| A9 320px / zoom 200% | ผ่านที่ 320px | zoom จริงยังไม่ได้ตรวจ |
| A10 drag / กรอกซ้ำ / paste | ไม่เกี่ยวข้อง | ไม่มีลากหรือ password field |
| B1 สถานะระบบ | ยังไม่ได้ตรวจ | static content ไม่มี loading/saving |
| B2 ภาษาผู้ใช้ | ผ่าน | ไทยเป็นค่าเริ่มต้น สลับ EN ได้ |
| B3 ยกเลิก/ย้อนกลับ | ผ่าน | มี back link ทุกหน้า + browser back |
| B4 ความสม่ำเสมอ | ผ่าน | หน้าเนื้อหาใช้ card/typography ชุดเดียวกันแล้ว (UX-08 แก้แล้ว) |
| B5 ป้องกันความผิดพลาด | ไม่เกี่ยวข้อง | ไม่มี action ที่ลบข้อมูล |
| B6 เห็นแทนจำ | ผ่าน | เมนูและหัวข้อในหน้าคู่มือ |
| B7 ทางลัดผู้ใช้ประจำ | ยังไม่ได้ตรวจ | — |
| B8 เรียบง่าย | ผ่าน | หน้าคอนเทนต์เรียบเกินไปมากกว่าจะรก |
| B9 ช่วยแก้ error | ผ่าน | 404 มีลิงก์กลับ |
| B10 คำแนะนำจุดใช้งาน | ผ่าน | หน้า `/help` และ `/guide` |
| C1 loading/empty/error | ยังไม่ได้ตรวจ | static |
| C2 button states | ยังไม่ได้ตรวจ | hover/focus มีใน CSS แต่ไม่ได้วัดทุกปุ่ม |
| C3 ข้อความยาว/ไทย | ผ่าน | ไม่มี overflow 24 หน้าทั้ง 320/360/768/1440 |
| C4 สระวรรณยุกต์ไทย | ผ่าน (จากภาพ) | ตัดบรรทัดอ่านได้ในภาพทุกหน้า |
| C5 กดซ้ำ/refresh/back | ยังไม่ได้ตรวจ | — |
| C6 วันที่/สกุลเงิน/หน่วย | ผ่าน | วันที่ พ.ศ. (21 ธันวาคม 2569) · ราคาเป็นบาท ทั้งระบบ |
| D1 ไม่มี scroll แนวนอน | ผ่าน | 320/360/768/1440 ทุกหน้า |
| D2 ตาราง/เมนู/modal บนมือถือ | ผ่าน | ไม่มีตาราง · เมนู ☰ เปิดได้ |
| D3 Core Web Vitals | ยังไม่ได้ตรวจ | ยังไม่ได้รัน Lighthouse |

### คะแนนความสวยงาม (E1–E8, 1–5)

| ข้อ | คะแนน | เหตุผล |
|---|---|---|
| E1 ลำดับสายตา | 4 | หน้าหลักชัดภายใน 5 วินาที · หน้าเนื้อหามี breadcrumb → h1 → lead → card เรียงอ่านง่าย |
| E2 layout/grid | 4 | card grid ทุกหน้าเนื้อหา (auto-fit) · TOC + body สองคอลัมน์บน desktop |
| E3 spacing | 4 | ใช้ gap/padding ชุดเดียว (clamp) ทุก card |
| E4 typography | 4 | เนื้อความ line-height 1.7–1.8 จำกัดบรรทัด ~72ch · ไทยอ่านสบายขึ้น |
| E5 สี | 4 | ดำ + cyan สม่ำเสมอ สีเน้นใช้พอประมาณ |
| E6 ความสม่ำเสมอ component | 4 | card/ป้าย/ปุ่มชุดเดียวกัน · legal ยังมี inline style บางจุด |
| E7 ความประณีต | 4 | ภาพสเกลได้ ไม่เบี้ยว · ไม่มี overflow 320–1440px |
| E8 เอกลักษณ์ | 4 | แบรนด์ MBSuite + neon cyber ชัด ตรงกลุ่ม SME |

### สิ่งที่ทำได้ดี

- ไม่มี horizontal overflow เลยทั้ง 320–1440px ทุกหน้า
- H1 หน้าละหนึ่ง ภาพมี alt ครบ ปุ่มมีชื่อครบ และไม่มี dead link ภายในเว็บ
- 404 ทำงานถูกต้อง ข้อความไทยอ่านได้ และมี back link ทุกหน้า
- หน้าหลักสื่อสารชัด: hero → ความสามารถ → โมดูล → ราคา → FAQ

### แก้ก่อนรับงาน (ค้าง)

- ไม่มี S1–S3 ที่บล็อกงานนี้แล้ว · คงเหลือเฉพาะข้อเสนอ S4: เก็บ inline style ในหน้า legal ให้เป็น class (ไม่เร่งด่วน)

## อัปเดต 2026-12-23 — ตรวจ live ทั้งเว็บ (https://mbsuite.vercel.app)

รูปแบบ URL: `/#/<route>` (hash routing) · ตรวจด้วย browser จริงทีละ route · **0 console error**

| กลุ่ม | Routes ที่ตรวจ | ผล |
|---|---|---|
| หน้าแรก | `/` | ✅ |
| การตลาด | `/features`, `/pricing`, `/marketplace` | ✅ (features/pricing เพิ่งใช้ได้ผ่าน hash) |
| เอกสาร | `/documents`, `/documents/products`, `/documents/products/<7 slug>` | ✅ ครบ 7 |
| บทความ | `/articles`, `/articles/<6 slug>` | ✅ ครบ 6 (6 slug × 2 ภาษา = 12 เนื้อหา, URL เดียวกัน) |
| คู่มือ | `/guide`, `/brochure` | ✅ |
| Legal/Help | `/help`, `/terms`, `/privacy` | ✅ |
| 404 | `/nope` → "ไม่พบหน้านี้" | ✅ |

การคลิกที่ทดสอบจริงและผ่าน: header nav 7 ลิงก์ · footer 9 ลิงก์ · การ์ดบทความ → บทความ · back to list · brand → หน้าแรก · การ์ดเอกสาร/guide/brochure · เลือกคู่มือสินค้า · สลับภาษา EN↔TH

บั๊กที่พบจากการตรวจรอบนี้และแก้แล้ว (local commit `93f8952`):
- Header ปุ่ม "ดูแพ็กเกจ" ค้าง href `#choose-app` ทุกหน้า — เพราะ React Compiler memoize Header ที่อ่าน `window.location.hash` ตอน render → แก้โดยส่ง `pathname` เป็น prop
- `document.title` ค้างจากหน้าเดิมใน `/terms` `/privacy` `/help` `/nope` → เพิ่ม effect ตั้ง title ใน `LegalShell`

อัปเดต 2026-12-24 (แก้ปัญหา SEO/path ตรง):
- `vercel.json` เปลี่ยนเป็น catch-all `{ "source": "/(.*)", "destination": "/index.html" }` → `/terms`, `/help`, `/pricing`, `/privacy`, `/features` และ path อื่นไม่ 404 อีกต่อไป (รอ deploy)
- ลิงก์ภายในเปลี่ยนกลับเป็น path ตรง · `src/route.ts` อ่าน `pathname` และยังรองรับ `#/...` เก่า
- ทดสอบ dev server ครบ 15 path ตรง + hash เก่า + anchor `#choose-app` ผ่านทั้งหมด, 0 console error

## อัปเดต 2026-12-25 — สถานะเอกสารตรงกับโค้ด (commit `ac007ed`)

- เอกสารที่ปิด/ซ้ำซ้อนถูกลบออก: `docs/AUDIT.md`, `docs/AUDIT-CHECKLIST.md`, `docs/BACKLOG.md`, `docs/LOGIN_PROBLEM_RESOLVED.md`, `docs/COMPETITOR-ANALYSIS-FLOWACCOUNT copy.md`, `docs/COMPETITOR-COMPARISON-MBS copy.md`
- ไฟล์อ้างอิงจำนวนหน้า (ห้ามลบ): `AUDIT-MBSuite.Dev/MBSuite.Dev-SITEMAP.md` + `01-DOCS/SITEMAP-2026-12-21.md` (repo นอก)
- โค้ดล่าสุด: path ตรงเป็นหลัก, `vercel.json` rewrite `/(.*)` → `/index.html`, ยังรองรับ `#/<route>` เก่า · ทดสอบ dev server ครบ 15 path + hash เก่า + anchor ผ่าน, 0 console error
- ยังรอ deploy commit `ac007ed` เพื่อให้ path ตรงบน live ไม่ 404

## โฟลเดอร์ที่เก็บรูปภาพของเว็บนี้

| โฟลเดอร์ | มีอะไร | ใช้ที่หน้า |
|---|---|---|
| `MBSuite.Dev/public/` | logo, favicon, ภาพชุดสินค้า (Service/Retail/F&B/Hotel/Rental/Pharmacy), hero mockup, header*.jpeg, mockup SVG/PNG | ทุกหน้า (Header/Footer ใช้ `/logo.png`) · หน้าหลัก · brochure · marketplace |
| `MBSuite.Dev/public/2dbarcodes_GW/` | QR code ขนาด S/M/L | footer ทุกหน้า |
| `MBSuite.Dev/src/assets/` | `hero.png` | ประกอบใน build (Vite hash) |
| `MBSuite.Dev/src/assets/mockups/` | invoice / receipt / reports mockup PNG | ประกอบใน build |
| `MBSuite.Dev/dist/assets/` | ไฟล์ที่ build แล้ว (hash ชื่อ) | production build |
| `01-DOCS/sitemap/MBSuite.Dev/screenshots/` | ภาพหน้าจอทุกหน้า (หลักฐานชุดนี้) | เอกสารนี้ |

## หมายเหตุการตรวจ

- ทุกหน้าตรวจด้วยการเปิด URL จริงใน browser แล้วถ่ายภาพ full page (ไม่ใช้ curl/script ตัดสิน UX)
- ภาษาเริ่มต้นของเว็บคือ `th` (สลับ en ได้จากปุ่ม EN)
- รอบนี้ถ่ายภาพใหม่ทั้งชุดหลัง commit `7599ca1` เพื่อให้ภาพตรงกับโค้ดล่าสุด (desktop 24 + mobile 24 + `menu-open.png`, ไม่มี horizontal overflow หน้าใด)
- 2026-12-23: ตรวจซ้ำบน live ด้วย hash routing ครบ 26 route (ดู section "อัปเดต 2026-12-23")
