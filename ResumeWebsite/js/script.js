document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
    }

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (navLinks) navLinks.classList.remove("open");
        });
    });

    const themeButton = document.querySelector("#themeToggle");

    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            const dark = document.body.classList.contains("dark");
            localStorage.setItem("websiteTheme", dark ? "dark" : "light");
            themeButton.textContent = dark ? "☀️" : "🌙";
        });
    }

    if (localStorage.getItem("websiteTheme") === "dark") {
        document.body.classList.add("dark");
        if (themeButton) themeButton.textContent = "☀️";
    }

    const backTop = document.querySelector(".back-top");

    window.addEventListener("scroll", function () {
        if (backTop) {
            backTop.style.display = window.scrollY > 300 ? "block" : "none";
        }
    });

    if (backTop) {
        backTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach(function (element) {
        observer.observe(element);
    });

    const typed = document.querySelector("#typedText");
    if (typed) {
        const words = ["Student", "Web Developer", "Programmer"];
        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const word = words[wordIndex];

            typed.textContent = word.substring(0, charIndex);

            if (!deleting && charIndex < word.length) {
                charIndex++;
                setTimeout(typeEffect, 100);
            } else if (deleting && charIndex > 0) {
                charIndex--;
                setTimeout(typeEffect, 55);
            } else {
                deleting = !deleting;
                if (!deleting) wordIndex = (wordIndex + 1) % words.length;
                setTimeout(typeEffect, 800);
            }
        }

        typeEffect();
    }

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const message = document.querySelector("#formMessage");
            if (message) {
                message.textContent =
                    "Thank you! Your form details have been validated successfully.";
                message.className = "form-message success";
            }

            contactForm.reset();
        });
    }

    // Optional jQuery enhancement when jQuery is loaded.
    if (window.jQuery) {
        jQuery(".reveal").addClass("jquery-ready");
    }
});
