/* =====================================================
   YOSHIRO PORTFOLIO
   Main Interactive Script
   ===================================================== */

const STORAGE_KEYS = {
    theme: "yoshiro-portfolio-theme",
    lang: "yoshiro-portfolio-lang"
};

function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    const htmlEl = document.documentElement;
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const initialTheme =
        savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : htmlEl.getAttribute("data-theme") || "dark";

    applyTheme(initialTheme, htmlEl, toggleBtn, metaTheme);

    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        const current = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEYS.theme, next);
        applyTheme(next, htmlEl, toggleBtn, metaTheme);
    });
}

function applyTheme(theme, htmlEl, toggleBtn, metaTheme) {
    htmlEl.setAttribute("data-theme", theme);

    if (metaTheme) {
        metaTheme.setAttribute("content", theme === "light" ? "#f5f7fb" : "#0d1117");
    }

    if (toggleBtn) {
        const icon = toggleBtn.querySelector("i");
        if (icon) {
            icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
        toggleBtn.setAttribute(
            "aria-label",
            theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
        );
    }
}

function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (!toggleBtn || !navMenu) return;

    const icon = toggleBtn.querySelector("i");

    function setMenuState(isOpen) {
        navMenu.classList.toggle("active", isOpen);
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
        toggleBtn.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");

        if (icon) {
            icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        }
    }

    toggleBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = !navMenu.classList.contains("active");
        setMenuState(isOpen);
    });

    navMenu.querySelectorAll("a.nav-link").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("click", (event) => {
        if (!navMenu.contains(event.target) && !toggleBtn.contains(event.target)) {
            setMenuState(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuState(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            setMenuState(false);
        }
    });
}

function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

function initLanguageToggle() {
    const langBtn = document.getElementById("language-toggle");
    if (!langBtn) return;

    const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
    let currentLang = savedLang === "en" ? "en" : "es";
    langBtn.textContent = currentLang === "es" ? "EN" : "ES";

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "es" ? "en" : "es";
        localStorage.setItem(STORAGE_KEYS.lang, currentLang);
        langBtn.textContent = currentLang === "es" ? "EN" : "ES";
        document.documentElement.setAttribute("lang", currentLang);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    function initActiveNavOnScroll() {
        const sections = document.querySelectorAll("main section[id]");
        const navLinks = document.querySelectorAll(".nav-menu a.nav-link");
        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                    });
                });
            },
            {
                rootMargin: "-40% 0px -50% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => observer.observe(section));
    }
    initTheme();
    initMobileMenu();
    initFooterYear();
    initLanguageToggle();
});