
// ==========================================
// ASVIN R - PORTFOLIO JAVASCRIPT
// ==========================================

// 1. MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.innerHTML =
                '<i class="fas fa-bars"></i>';

        });

    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !event.target.closest(".navbar") &&
            navLinks.classList.contains("open")
        ) {

            navLinks.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.innerHTML =
                '<i class="fas fa-bars"></i>';

        }

    });

}


// 2. TYPING ANIMATION

const roles = [
    "Web Developer",
    "Frontend Developer",
    "Java Developer"
];

const typingText =
    document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function animateRole() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    typingText.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting && charIndex < currentRole.length) {

        charIndex++;

        setTimeout(animateRole, 95);

    }

    else if (!deleting) {

        deleting = true;

        setTimeout(animateRole, 1300);

    }

    else if (charIndex > 0) {

        charIndex--;

        setTimeout(animateRole, 45);

    }

    else {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        setTimeout(animateRole, 250);

    }

}

if (typingText) {
    setTimeout(animateRole, 600);
}


// 3. SCROLL PROGRESS BAR

const progressBar =
    document.getElementById("progress-bar");

function updateProgress() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

    if (progressBar) {

        progressBar.style.width =
            progress + "%";

    }

}

window.addEventListener(
    "scroll",
    updateProgress,
    { passive: true }
);

updateProgress();


// 4. BACK TO TOP BUTTON

const backToTop =
    document.querySelector(".back-to-top");

function updateBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 400) {

        backToTop.classList.add("visible");

    }

    else {

        backToTop.classList.remove("visible");

    }

}

window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
);

updateBackToTop();

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 5. DYNAMIC FOOTER YEAR

const currentYear =
    document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


// 6. CONTACT FORM - EMAIL FUNCTIONALITY

const contactForm =
    document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData =
            new FormData(contactForm);

        const name =
            String(formData.get("name") || "").trim();

        const email =
            String(formData.get("email") || "").trim();

        const message =
            String(formData.get("message") || "").trim();

        // Replace this with your actual email address

        const receiver =
            "YOUR_EMAIL@example.com";

        const subject =
            encodeURIComponent(
                "Portfolio enquiry from " + name
            );

        const body =
            encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

        window.location.href =
            "mailto:" + receiver +
            "?subject=" + subject +
            "&body=" + body;

    });

}


// 7. REVEAL SECTIONS ON SCROLL

const revealElements = document.querySelectorAll(
    ".section-header, .skill-card, .project-card, " +
    ".experience-card, .stat-card, .contact-info, .contact-form"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}
