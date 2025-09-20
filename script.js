// Main interactive script for portfolio

document.addEventListener("DOMContentLoaded", () => {
        // Dark Mode / Light Mode Toggle
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    function setTheme(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        if (themeIcon) {
            themeIcon.classList.toggle('fa-moon', !isDark);
            themeIcon.classList.toggle('fa-sun', isDark);
        }
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }
    if (themeToggleBtn) {
        // Load theme from localStorage
        const savedTheme = localStorage.getItem('theme');
        setTheme(savedTheme === 'dark');
        themeToggleBtn.addEventListener('click', () => {
            const isDark = !document.body.classList.contains('dark-mode');
            setTheme(isDark);
        });
    }

    // Welcome Button Alert
    const welcomeBtn = document.getElementById("welcomeBtn");
    if (welcomeBtn) {
        welcomeBtn.addEventListener("click", () => {
            alert(
                "Welcome to my portfolio! 🚀\n\nThanks for visiting. I'm excited to share my work with you and discuss potential collaborations!"
            );
        });
    }

        // Dynamic Greeting based on local time
    const greetingEl = document.getElementById("dynamicGreeting");
    if (greetingEl) {
        const now = new Date();
        const hour = now.getHours();
        let greeting = "Hello";
        if (hour >= 5 && hour < 12) {
            greeting = "Good Morning";
        } else if (hour >= 12 && hour < 18) {
            greeting = "Good Afternoon";
        } else {
            greeting = "Good Evening";
        }
        greetingEl.textContent = `${greeting}!`;
    }


    // Resume Download Button
    const resumeBtn = document.getElementById("resumeBtn");
    if (resumeBtn) {
        resumeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const link = document.createElement("a");
            link.href = "public/Modern-Resume_RosaryGarcia.pdf";
            link.download = "Rosary_Garcia_Resume.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => {
                alert("Resume download started! 📄\n\nThank you for your interest in my work!");
            }, 200);
        });
    }
    
    // Contact Form Validation
    // Contact Form Validation and Feedback
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const formError = document.getElementById('formError');
    const colorChangeBtn = document.getElementById("colorChangeBtn");

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            formError.textContent = '';
            formError.style.display = 'none';

            // Basic validation
            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                e.preventDefault();
                formError.textContent = 'Please fill out all fields.';
                formError.style.display = 'block';
                return;
            } else if (!emailInput.value.includes('@')) {
                e.preventDefault();
                formError.textContent = 'Email must contain an "@" symbol.';
                formError.style.display = 'block';
                return;
            }

            // Show feedback and reset button
            if (colorChangeBtn) {
                colorChangeBtn.classList.add("active");
                colorChangeBtn.textContent = "Message Sent! ✓";
                colorChangeBtn.style.backgroundColor = "#8b5cf6";

                setTimeout(() => {
                    alert("Thank you for your message! 📧\n\nI'll get back to you as soon as possible.");
                }, 300);

                setTimeout(() => {
                    colorChangeBtn.classList.remove("active");
                    colorChangeBtn.textContent = "Send Message";
                    colorChangeBtn.style.backgroundColor = "#ea580c";
                }, 3000);
            }
        });
    }
    // Project Button Hover and Click Effects
    document.querySelectorAll(".project-button").forEach((button) => {
        button.addEventListener("mouseenter", function () {
            const icon = this.querySelector("i");
            if (icon) icon.style.animation = "project-icon-bounce 0.6s";
        });
        button.addEventListener("mouseleave", function () {
            const icon = this.querySelector("i");
            if (icon) icon.style.animation = "";
        });
        button.addEventListener("click", function () {
            this.style.transform = "translateY(-1px) scale(1.02)";
            setTimeout(() => {
                this.style.transform = "";
            }, 150);
        });
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }); 
    

    // Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Animate Project Cards on Scroll
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll(".project-card").forEach((card) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(card);
    });

    // Typing Effect for Hero Subtitle
    const subtitle = document.querySelector(".hero-subtitle");
    if (subtitle) {
        const originalText = subtitle.getAttribute("data-original") || subtitle.textContent;
        subtitle.textContent = "";
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                subtitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        }
        setTimeout(typeWriter, 800);
    }

    // Skill Tag Hover Effect
    document.querySelectorAll(".skill-tag").forEach((tag) => {
        tag.addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.1) rotate(5deg)";
            this.style.transition = "transform 0.2s";
        });
        tag.addEventListener("mouseleave", function () {
            this.style.transform = "scale(1) rotate(0deg)";
        });
    });

    // Social Link Hover Effect
    document.querySelectorAll(".social-link").forEach((link) => {
        link.addEventListener("mouseenter", function () {
            const icon = this.querySelector("i");
            if (icon) {
                icon.style.transform = "rotate(15deg) scale(1.3)";
                icon.style.transition = "transform 0.3s";
            }
        });
        link.addEventListener("mouseleave", function () {
            const icon = this.querySelector("i");
            if (icon) icon.style.transform = "rotate(0deg) scale(1)";
        });
    });

    // Experience Item Icon Hover Effect
    document.querySelectorAll(".experience-item").forEach((item) => {
        item.addEventListener("mouseenter", function () {
            const icon = this.querySelector("i");
            if (icon) {
                icon.style.transform = "rotate(360deg) scale(1.2)";
                icon.style.transition = "transform 0.6s";
            }
        });
        item.addEventListener("mouseleave", function () {
            const icon = this.querySelector("i");
            if (icon) icon.style.transform = "rotate(0deg) scale(1)";
        });
    });
});