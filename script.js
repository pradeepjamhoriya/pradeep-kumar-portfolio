
"use strict";

/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });

    // Close menu after clicking navigation link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

        });

    });

}


/* =====================================
   2. TYPING EFFECT
===================================== */

const roleElement = document.querySelector(".hero-content h2");

if (roleElement) {

    const roles = [
        "Aspiring Software Developer",
        "Web Developer",
        "Computer Science Student",
        "Tech Enthusiast"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typingEffect() {

        const currentRole = roles[roleIndex];

        if (!deleting) {

            roleElement.textContent =
                currentRole.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentRole.length) {

                deleting = true;

                setTimeout(typingEffect, 1500);

                return;
            }

        } else {

            roleElement.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                roleIndex = (roleIndex + 1) % roles.length;

            }

        }

        setTimeout(typingEffect, deleting ? 50 : 100);

    }

    typingEffect();

}


/* =====================================
   3. SCROLL REVEAL ANIMATION
===================================== */

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    sections.forEach(section => {

        revealObserver.observe(section);

    });

} else {

    sections.forEach(section => {
        section.classList.add("show");
    });

}


/* =====================================
   4. ACTIVE NAVIGATION ON SCROLL
===================================== */

const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const navObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },
        {
            threshold: 0.4
        }
    );

    pageSections.forEach(section => {

        navObserver.observe(section);

    });

}


/* =====================================
   5. DYNAMIC COPYRIGHT YEAR
===================================== */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =====================================
   6. WHATSAPP CONTACT FORM
===================================== */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Pradeep Kumar WhatsApp Number
        const phoneNumber = "918461998146";

        // Get Form Values
        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        // Validate Form
        if (!name || !email || !subject || !message) {

            alert("Please fill in all fields.");

            return;

        }

        // Email Validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }


        // Create WhatsApp Message
        const whatsappMessage = `
Hello Pradeep Kumar!

You have received a new inquiry from your Portfolio Website.

----------------------------

Name: ${name}

Email: ${email}

Subject: ${subject}

Message:
${message}

----------------------------

Sent from Pradeep Kumar Portfolio.
        `;


        // Generate WhatsApp URL
        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        // Open WhatsApp
        window.open(whatsappURL, "_blank");


        // Clear Form
        contactForm.reset();

    });

}


/* =====================================
   7. SMOOTH SCROLL
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =====================================
   8. CONSOLE MESSAGE
===================================== */

console.log(
    "%cWelcome to Pradeep Kumar's Portfolio!",
    "color: #38bdf8; font-size: 18px; font-weight: bold;"
);

console.log("Portfolio successfully loaded.");
