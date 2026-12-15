# Backlog (Micro Business Suite) — ย้ายไปแหล่งหลักแล้ว

> **Canonical source:** `../Micro-Business-Suite/docs/BACKLOG.md` ใน repo `Micro-Business-Suite`
> ไฟล์นี้ใน repo MBSuite.Dev เคยเป็นสำเนาซ้ำของ backlog หลัก แต่เนื้อหาล้าหลัง (ฉบับเดิมอัปเดต 2026-11-05: P1/P3/P4 ยังเป็น "เปิดอยู่")
> ตั้งแต่วันที่ **2026-12-16** ให้ยึดไฟล์ของ Suite เป็นฐานเดียว — ห้ามแก้รายการค้างในสำเนานี้ ให้ไปแก้ที่ไฟล์หลักเท่านั้น

## สถานะสรุป P1–P4 (ณ 16/12/2569 — อ้างอิง Suite BACKLOG เป็นหลัก)

| รายการ | สถานะ |
|---|---|
| P1 — Dashboard cross-company leak | ✅ ปิดงานแล้ว (query มี company scope ครบ + probe schema + sync integration test/harness) |
| P2 — Rebrand โลโก้/ชื่อ "Micro-Business-Suite" | ⏸️ เลื่อนตามคำสั่งเจ้าของเดิม (2026-09-25) — ไม่ได้เริ่มในรอบนี้ |
| P3 — IDOR invoices/expenses | ✅ ปิดงานแล้ว (pages + actions มี company scope/own-check + static & integration guards) |
| P4 — Vouchers list API (dead-end) | ✅ ปิดแล้ว (`GET /api/vouchers` มีอยู่และ scope ตาม session company + integration test) |

รายละเอียดข้อเท็จจริง แนวทาง และหลักฐานการปิดงานแต่ละข้ออยู่ใน `../Micro-Business-Suite/docs/BACKLOG.md`
