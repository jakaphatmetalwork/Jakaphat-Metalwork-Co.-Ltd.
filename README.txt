JAKKRAPHAT METALWORK — MULTI-PAGE STATIC WEBSITE
================================================

วิธีเปิด
1) แตกไฟล์ ZIP
2) เปิดโฟลเดอร์นี้ด้วย VS Code
3) คลิกขวา index.html > Open with Live Server
   หรือดับเบิลคลิก index.html เพื่อเปิดในเบราว์เซอร์
ไม่ต้องติดตั้ง Node.js / npm / React / Vite

โครงสร้าง
- index.html : หน้าแรก
- pages/ : หน้า About, Services, Portfolio, Process, Articles, Contact
- assets/css/style.css : สี ฟอนต์ ระยะห่าง ขนาดภาพ และ Responsive ทั้งเว็บไซต์
- assets/js/main.js : เมนูมือถือ ตัวกรอง Portfolio และแบบฟอร์ม
- assets/images/ : รูปภาพ โลโก้ และภาพตัวอย่าง

การเปลี่ยนภาพ
- โลโก้: assets/images/brand/logo-placeholder.svg
- ภาพ Hero: assets/images/hero/hero-metalwork.svg
- ภาพบริการ: assets/images/services/
- ภาพผลงาน: assets/images/portfolio/

แนะนำขนาดภาพจริง
- Hero: 1920 x 1100 px (แนวนอน)
- Service cards: 1200 x 900 px (4:3)
- Portfolio: 1400 x 1100 px (แนวนอนใกล้ 5:4)
- Logo: SVG หรือ PNG พื้นหลังโปร่งใส ความกว้างประมาณ 500 px
รูปจะถูก crop ด้วย object-fit: cover เพื่อให้เต็มกรอบโดยไม่ยืด

แก้ช่องทางติดต่อ
- แก้เบอร์โทรและลิงก์ LINE / Social ใน footer และหน้า Contact
- แก้อีเมล contact@example.com ใน assets/js/main.js
- แบบฟอร์มตอนนี้เปิดโปรแกรมอีเมลของผู้เข้าชม ไม่ได้บันทึกข้อมูลลงฐานข้อมูล
- ปุ่ม LINE และข้อมูลติดต่อเป็น placeholder ต้องเปลี่ยนเป็นลิงก์จริงก่อนเผยแพร่

หมายเหตุ
ภาพใน assets/images เป็นภาพคอนเซปต์ SVG สำหรับจัดเลย์เอาต์ ไม่ใช่ภาพถ่ายผลงานจริง
คอนเทนต์ประวัติและขอบเขตบริการควรตรวจทานให้ตรงกับข้อมูลบริษัทก่อนเปิดใช้งาน
