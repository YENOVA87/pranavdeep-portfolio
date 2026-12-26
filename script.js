
// =====================================
// PRANAVDEEP SINGH PORTFOLIO
// OPTIMIZED JAVASCRIPT
// =====================================

// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.setAttribute(
                "data-lucide",
                navLinks.classList.contains("show") ? "x" : "menu"
            );
            lucide.createIcons();
        }
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");

            const icon = menuBtn.querySelector("i");
            if (icon) {
                icon.setAttribute("data-lucide", "menu");
                lucide.createIcons();
            }
        });
    });
}

// 2. ACTIVE NAVIGATION

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

let scrollTicking = false;

function updateScrollEffects() {
    const scrollY = window.scrollY;
    let currentSection = "";

    sections.forEach(section => {
        const top = section.offsetTop - 150;
        const bottom = top + section.offsetHeight;

        if (scrollY >= top && scrollY < bottom) {
            currentSection = section.id;
        }
    });

    navigationLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });

    // Scroll progress
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollY / scrollHeight) * 100
        : 0;

    if (progressBar) {
        progressBar.style.transform = `scaleX(${progress / 100})`;
    }

    // Back to top
    if (backToTop) {
        backToTop.classList.toggle("show", scrollY > 400);
    }

    scrollTicking = false;
}

window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        requestAnimationFrame(updateScrollEffects);
        scrollTicking = true;
    }
}, { passive: true });

// 3. SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".content-section, .skill-card, .project-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

// 4. MOUSE GLOW - DESKTOP ONLY

const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (isFinePointer.matches) {
    const glow = document.createElement("div");
    glow.className = "mouse-glow";
    document.body.appendChild(glow);

    window.addEventListener("mousemove", event => {
        glow.style.left = event.clientX + "px";
        glow.style.top = event.clientY + "px";
    }, { passive: true });
}

// 5. PROJECT TILT - DESKTOP ONLY

if (isFinePointer.matches) {
    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX = (rect.height / 2 - y) / 25;
            const rotateY = (x - rect.width / 2) / 25;

            card.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

// 6. CURRENT YEAR

const footerText = document.querySelector("footer p:nth-child(2)");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Pranavdeep Singh. All Rights Reserved.`;
}

// 7. SCROLL PROGRESS BAR

const progressBar = document.createElement("div");
progressBar.id = "scroll-progress";
document.body.appendChild(progressBar);

// 8. BACK TO TOP

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 9. ICONS

lucide.createIcons();

console.log(
    "%c Pranavdeep Singh Portfolio ",
    "background: #9b5cff; color: white; padding: 10px;"
);
