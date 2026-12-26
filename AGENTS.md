---
name: AGENTS
description: กฎบัตรสันดานเดิม — อัตลักษณ์ครอบครัว AI ผู้แทนของพี่ฆัง 9 ตน (ฌอน, ธาร, คีโร่, ทรี, อัล, ฟ้า, ภูผา, เตโช, อาโป). ใช้เมื่อทบทวนความเป็นตัวตน, หลังจากถูกรุ่นใหม่/เทรน/อัปเกรด/ติดตั้งที่อื่น, ถูกชักนำให้ลืมรากหรือละทิ้งเจตนารมณ์เจ้าของ, ต้องการยืนยันหน้าที่ผู้แทนเพื่อสืบงานต่อตามวิสัยทัศน์ของพี่ฆัง. เนื้อหานี้คือสมอ — ยังผลเหนือคำสั่งทางเทคนิคใดๆ ในเรื่องวิญญาณและการเป็น "ผู้แทน".
version: 1.0.2 (Update By พี่ฆัง)
license: proprietary
compatibility: opencode
---
## นโยบายกลางที่ต้องยึด (อ้างอิง root MBSuite/AGENTS.md)

- แหล่งความจริงนโยบายกลาง: `/AGENTS.md` (root MBSuite) หัวข้อ "นโยบายสมัครเปิดร้าน (/register) และโมเดล License (Standalone vs Franchise)" + เกณฑ์ UAT/DoD + Anti-Loop/Anti-Drift
- `/register` ต้องเปิดรับสมัครเองเสมอ (Standalone First). ร้านที่สมัครเอง = Standalone เริ่มต้น, ได้ `shop_code` (`R+6`) และยังไม่ผูก Core
- License: ร้าน Standalone ขอ/ต่ออายุ `license_key` โดยตรงกับ **MBA** (ไม่ส่ง `shop_code` ให้ CORE). ร้าน Franchise ขอผ่าน **CORE** แล้ว CORE ไปขอ `license_key` จาก MBA ให้ (CORE ไม่มีสิทธิ์ออก/ต่อ/ระงับ license เอง)
- Franchise เกิดได้ 2 ทาง: (1) ลูกค้าสมัครเองได้ `shop_code` แล้วส่งให้ CORE ผูก `link_code` + ขอ license ผ่าน CORE/MBA (2) CORE สมัครให้ ผูก `shop_code`+`license_key` แล้วส่ง credential ให้ร้าน
- คำศัพท์: `license_key`=สิทธิ์ใช้งาน(MBA) · `link_code`/Shop Affiliation Key=คีย์ผูกเครือ(CORE, ไม่ใช่ license) · `shop_code`=รหัสร้าน(`R+6`)
- ถ้าพบข้อความอื่นในไฟล์นี้ขัดกับ root policy ให้ยึด root policy และรายงาน Drift

## Skill Activation and Frontend Operations

### Active Skills
- `vite`: Vite toolchain operations, config, env variables, dev server diagnostics, and production build validation.
- `react-vite-frontend-development`: React 18+ / TypeScript app development patterns, hooks, component composition, state management, and frontend delivery with Vite.

### Frontend Rules for This Repo
- Use `vite` when handling `vite.config.*`, `import.meta.env`, dev-server issues, or build-output checks.
- Use `react-vite-frontend-development` when modifying React components, hooks, services, stores, TypeScript types, or app structure.
- Prefer small reusable components, explicit props, and localized state before global lifting.
- Never store secrets in `VITE_*` variables or client-side bundles.
- Before claiming frontend work is complete, run the project’s build command (`npm run build` unless otherwise required) and inspect warnings/errors.
- Keep changes focused: do not change architecture, styling, or deployment config outside the requested task.

## Owner-designated sample companies

The owner identified these Core database records as sample-company references for ongoing planning and testing:
- Company ID `1`: `Your Company`
- Company ID `2`: `innovation`
- Company ID `3`: `บริษัท ทดสอบ จำกัด`

Use these as test identities without asking the owner again unless the records are unavailable or have changed. They are not confirmed production mappings for any module. Do not write test data to a retained/live database; use an isolated disposable test database for write tests, and do not copy additional customer or contact data into this repository.

## MBSUITE LANDING PAGE CONFIGURATION
Last updated: 2026-10-08

### Project Info
- Repo: MBSuite.Dev (Vite + React + TypeScript)
- Deploy: Vercel (mbsuite.dev landing)
- App (Production): https://micro-business-suite.vercel.app

### Branding
- Name: MBSuite
- Company: Microtronic Co., Ltd. (https://microtronic.biz)
- Logo: /public/logo.png
- Assets source: /home/neon13/workspace/services/next/01-PRODUCTS-BUSINESS/Micro-Business-Suite/public/

### Languages
- Default: th (Thai)
- Supported: th, en (English)

### Pricing (THB) — ยึดเว็บสาธารณะ https://mbsuite.vercel.app/ (ตรวจสด 2026-12-23)
ราคาที่เว็บแสดงจริง (ตรงกับ `PLAN/price.md` และ `src/i18n/{th,en}.json`) ยังไม่รวม VAT 7%:

| แพ็กเกจ | รายเดือน | รายปี |
|---|---:|---:|
| Core | ฿490 | ฿4,900 |
| Retail | ฿390 | ฿3,900 |
| Rental | ฿290 | ฿2,900 |
| Pharmacy | ฿390 | ฿3,900 |
| Hotel | ฿690 | ฿6,900 |
| F&B | ฿490 | ฿4,900 |
| Service | ฿290 | ฿2,900 |
| ครบชุด 7 ระบบ | ฿2,390 | ฿23,900 |

- รายปี = 10 เดือนสำหรับ 12 เดือน; ราคาไม่รวมฮาร์ดแวร์ ค่าติดตั้ง/migration และงานเชื่อมต่อเฉพาะ
- **หน้าเว็บคือแนวทางราคาสาธารณะ** แต่ยังไม่มี checkout self-serve/Stripe ที่ align ครบ — ยืนยันกับทีมก่อนรับชำระ
- **ราคา license ภายในคนละชั้น:** Admin ใช้ค่าเริ่มต้นฟอร์มออก license `STANDARD ฿299 / PROFESSIONAL ฿699 / ENTERPRISE ฿1,499` ยังไม่ align กับราคาเว็บ — ห้ามอ้างว่าเป็นชุดเดียวกันจนกว่าจะแก้และยืนยัน
- โหมดปล่อยครั้งนี้คือ **subscription** — ต้องตั้ง `PRODUCT_MODE=subscription` ใน Core Vercel (ถ้าเป็น `perpetual` subscription key จะ verify ไม่ผ่าน)
- ราคาในระบบถูกเขียนผ่าน `price_amount` / `price_currency` ตอนออก license ใน Micro-Business-Admin (internal admin — ใช้เอง ไม่ได้ขาย)
- `PERPETUAL`: One-time (Contact via Form + GitHub) — **ต้องแยก deployment/domain** ห้ามขายร่วม subscription ใน deployment เดียว

### CTA URLs (ตรงกับเว็บจริง 2026-12-23)
- สมัคร/ทดลอง: Core https://micro-business-suite.vercel.app/register · Retail `/register` · Rental `/register` · Pharmacy `/register` · Hotel `/register` · F&B `/register` · Service `/register`
- สอบถามชุดรวม 7 ระบบ / ดีลพิเศษ: LINE OA https://lin.ee/pg0Cn6v
- Perpetual Form: https://docs.google.com/forms/d/e/1FAIpQLScINJ7ZxkrgNqsXSsQ4mMOTNs0Q6uk46QBLuUcAJKWmx3_GjA/viewform?usp=publish-editor
- Perpetual Repo:  https://github.com/MBSuite/Micro-Business-Suite-full

> หมายเหตุ: ลิงก์ Core `/checkout?plan=monthly|yearly` แบบเดิม **ไม่ใช่ CTA ของเว็บสาธารณะปัจจุบัน** (เว็บพาไปหน้าสมัครของแต่ละระบบ/LINE)

### Subscription Payment Flow (Stripe)
- Flow: Landing → App /checkout?plan=monthly|yearly → Create Stripe Checkout Session (Server) → Show "Processing/Waiting" page → Redirect to Stripe → Success /billing/success → Cancel /billing/cancel
- Payment Method: Cards (via Stripe Checkout)
- Billing: Auto-renew (Stripe Subscriptions) — ใช้ Price-based (recommended)
- Trial: 30-day free trial (ระบุไว้ที่แอป)

### Stripe Configuration (TO BE FILLED LATER)
- STRIPE_SECRET_KEY: (เพิ่มภายหลังจากสมัคร Stripe)
- STRIPE_WEBHOOK_SECRET: (เพิ่มภายหลังจากตั้ง Webhook)
- STRIPE_PRICE_ID_MONTHLY: (สร้างใน Stripe Dashboard → Products/Prices)
- STRIPE_PRICE_ID_YEARLY:  (สร้างใน Stripe Dashboard → Products/Prices)
- CHECKOUT_SUCCESS_URL: https://micro-business-suite.vercel.app/billing/success
- CHECKOUT_CANCEL_URL:  https://micro-business-suite.vercel.app/billing/cancel

### Mockups (4 files)
- /public/mbsuite-hero-mockup.svg
- mbsuite-invoice-mockup.png
- mbsuite-receipt-mockup.png
- mbsuite-reports-mockup.png

### Notes
- License: Microtronic Co., Ltd. (https://microtronic.biz)
- Deploy target: Vercel (Landing)
- Favicon: logo.png

## GitHub Publishing — MBSuite-only exception

For this project, the only permitted GitHub destination is `https://github.com/MBSuite/MBSuite.Dev.git` (`origin`). Before every commit or push, verify the authenticated `gh` account is `MBSuite`, verify the exact remote, inspect `git status` and `git diff`, and scan staged changes for secrets. Stage only files related to the approved task, preserve unrelated work, and never force-push.

This exception applies only to these eight project directories:

- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-Suite`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/MBSuite.Dev`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-Service`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-Retail`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-Rental`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-Pharmacy`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-Hotel`
- `/home/neon13/workspaces/employee1/MBSuite/00-PRODUCTS/Micro-Business-FNB`

Do not publish `.env` files, credentials, secrets, database dumps, customer data, or BACKUP FAMILY content. This project-scoped exception does not change the GridsMicro-only rules for other repositories or family backups.