// ===== INITIALIZE LUCIDE ICONS =====
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    initScrollAnimations();
    initSkillBars();
});
// ===== DARK / LIGHT MODE =====
let isDark = false;
function toggleTheme() {
    isDark = !isDark;
    document.documentElement.classList.toggle("dark", isDark);
    document.getElementById("themeIconMoon").style.display = isDark ? "none" : "block";
    document.getElementById("themeIconSun").style.display = isDark ? "block" : "none";
}
// ===== HAMBURGER MENU =====
function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const menuIcon = document.getElementById("menuIcon");
    const closeIcon = document.getElementById("closeIcon");
    const isOpen = menu.classList.toggle("open");
    menuIcon.style.display = isOpen ? "none" : "block";
    closeIcon.style.display = isOpen ? "block" : "none";
}
// ===== SMOOTH SCROLL =====
function smoothScroll(e, id) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    // Close mobile menu
    const menu = document.getElementById("mobileMenu");
    if (menu.classList.contains("open")) toggleMenu();
}
// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
// ===== SCROLL ANIMATIONS (Intersection Observer) =====
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
}
// ===== SKILL BARS ANIMATION =====
function initSkillBars() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.querySelector(".skill-fill").classList.add("animated");
                }
            });
        },
        { threshold: 0.3 }
    );
    document.querySelectorAll(".skill-item").forEach((el) => observer.observe(el));
}
// ===== CONTACT FORM → GOOGLE SHEETS =====
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
document.getElementById("contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("submitBtn");
    const status = document.getElementById("formStatus");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !message) return;
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
        await fetch(GOOGLE_SHEET_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
        });
        status.textContent = "Message sent successfully! ✓";
        status.className = "form-status success";
        document.getElementById("contactForm").reset();
    } catch {
        status.textContent = "Something went wrong. Please try again.";
        status.className = "form-status error";
    }
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="send" style="width:18px;height:18px"></i> Send Message';
    lucide.createIcons();
    setTimeout(() => { status.textContent = ""; }, 4000);
});