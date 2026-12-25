
// =========================================================
// JAVASCRIPT กลางของเว็บไซต์ — เมนูมือถือ / ปีลิขสิทธิ์ / Portfolio
// =========================================================

// เลือกปุ่มเปิดเมนูบนมือถือ
const menuToggle = document.querySelector(".menu-toggle");
// เลือกแถบเมนูหลัก
const siteNav = document.querySelector(".nav");
// เมื่อกดปุ่ม ให้สลับการแสดงเมนูมือถือ
if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  // เมื่อเลือกเมนูแล้ว ให้ปิดเมนูบนมือถือ
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// แสดงปีปัจจุบันอัตโนมัติใน Footer
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ระบบกรองผลงานในหน้า Portfolio ตาม data-category
const filterButtons = document.querySelectorAll("[data-filter]");
const projectItems = document.querySelectorAll("[data-category]");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    projectItems.forEach((project) => {
      project.hidden = filter !== "all" && project.dataset.category !== filter;
    });
  });
});

// แบบฟอร์มตัวอย่าง: เปิดอีเมลของผู้ใช้พร้อมข้อความที่กรอก (ต้องเปลี่ยนอีเมลจริงก่อนใช้)
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name") || "";
    const phone = formData.get("phone") || "";
    const service = formData.get("service") || "";
    const detail = formData.get("detail") || "";
    const subject = encodeURIComponent("สอบถามงานจากเว็บไซต์ Jakaphat Metalwork");
    const body = encodeURIComponent(`ชื่อ: ${name}\nโทรศัพท์: ${phone}\nบริการ: ${service}\nรายละเอียด: ${detail}`);
    // TODO: เปลี่ยน contact@example.com เป็นอีเมลบริษัท
    window.location.href = `mailto:contact@example.com?subject=${subject}&body=${body}`;
  });
}



/* =========================================================
   TRUST SCROLL REVEAL — Animation เมื่อเลื่อนหน้าจอหน้าหลัก
   ========================================================= */

(() => {

    const initTrustAnimation = () => {

        const trustGrid = document.querySelector(".trust-grid.reveal-stagger");

        if (!trustGrid) return;

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                } else {

                    entry.target.classList.remove("is-visible");

                }

            });

        }, {
            threshold: 0.2,
            rootMargin: "0px 0px -50px 0px"
        });

        observer.observe(trustGrid);

    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTrustAnimation);
    } else {
        initTrustAnimation();
    }

})();