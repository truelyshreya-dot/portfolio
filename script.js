// =========================
// PORTFOLIO JAVASCRIPT
// =========================

// Show a message when the page is loaded
document.addEventListener("DOMContentLoaded", function () {
    console.log("Shreya's Portfolio Loaded");
});


// =========================
// NAVIGATION ACTIVE LINK
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {

        link.style.color = "";

        if (link.getAttribute("href") === "#" + currentSection) {
            link.style.color = "#4da6ff";
        }
    });

});


// =========================
// SCROLL REVEAL
// =========================

const cards = document.querySelectorAll(
    ".skill-card, .project-card, .education-card"
);

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


// Initial card state
cards.forEach(function (card) {

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(card);

});
// =========================
// ANIMATED CYBERSECURITY NETWORK BACKGROUND
// =========================

(function () {
    const canvas = document.getElementById("network-bg");

    if (!canvas) {
        console.error("Canvas #network-bg not found in index.html");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width;
    let height;
    let particles = [];
    let animationFrame;

    const particleCount = 75;
    const connectionDistance = 140;

    const mouse = {
        x: null,
        y: null,
        radius: 150
    };

    // Resize canvas
    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * pixelRatio;
        canvas.height = height * pixelRatio;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        createParticles();
    }

    // Create particles
    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                radius: Math.random() * 1.8 + 1
            });
        }
    }

    // Draw particles and connecting lines
    function drawNetwork() {
        ctx.clearRect(0, 0, width, height);

        // Update and draw particles
        particles.forEach(function (particle) {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce at screen edges
            if (particle.x < 0 || particle.x > width) {
                particle.vx *= -1;
            }

            if (particle.y < 0 || particle.y > height) {
                particle.vy *= -1;
            }

            // Mouse interaction
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius && distance > 0) {
                    const force = (mouse.radius - distance) / mouse.radius;

                    particle.x += (dx / distance) * force * 1.5;
                    particle.y += (dy / distance) * force * 1.5;
                }
            }

            // Draw particle
            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(75, 220, 255, 0.8)";
            ctx.fill();
        });

        // Draw connecting lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i];
                const p2 = particles[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    const opacity = 1 - distance / connectionDistance;

                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);

                    ctx.strokeStyle =
                        `rgba(0, 170, 255, ${opacity * 0.35})`;

                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        animationFrame = requestAnimationFrame(drawNetwork);
    }

    // Mouse movement
    window.addEventListener("mousemove", function (event) {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener("mouseout", function () {
        mouse.x = null;
        mouse.y = null;
    });

    // Touch support
    window.addEventListener("touchmove", function (event) {
        if (event.touches.length > 0) {
            mouse.x = event.touches[0].clientX;
            mouse.y = event.touches[0].clientY;
        }
    }, { passive: true });

    window.addEventListener("touchend", function () {
        mouse.x = null;
        mouse.y = null;
    });

    // Resize screen
    window.addEventListener("resize", resizeCanvas);

    // Start animation
    resizeCanvas();
    drawNetwork();

})();




// =====================================
// SECURITY ACTIVITY DETECTOR DEMO
// =====================================

(function () {
    const activitySelect = document.getElementById("activity-select");
    const analyzeButton = document.getElementById("analyze-activity");
    const resultBox = document.getElementById("activity-result");

    // Stop safely if the demo is not present.
    if (!activitySelect || !analyzeButton || !resultBox) {
        return;
    }

    const sampleActivities = {
        "failed-login": {
            level: "HIGH RISK",
            className: "demo-high",
            title: "Repeated failed login attempts",
            explanation:
                "Multiple unsuccessful login attempts may indicate a possible brute-force pattern."
        },

        "unusual-request": {
            level: "MEDIUM RISK",
            className: "demo-medium",
            title: "Unusual request pattern",
            explanation:
                "This sample represents an unusual request pattern that may need investigation."
        },

        "normal-visit": {
            level: "LOW RISK",
            className: "demo-low",
            title: "Normal page visit",
            explanation:
                "This sample represents an ordinary page visit with no suspicious behavior specified."
        }
    };

    analyzeButton.addEventListener("click", function () {
        const selectedActivity = activitySelect.value;

        if (!selectedActivity) {
            resultBox.className = "activity-result";
            resultBox.textContent = "Please select a sample activity first.";
            return;
        }

        const result = sampleActivities[selectedActivity];

        if (!result) return;

        resultBox.className = "activity-result " + result.className;

        const label = document.createElement("span");
        label.className = "risk-label";
        label.textContent = result.level;

        const title = document.createElement("strong");
        title.textContent = result.title;

        const explanation = document.createElement("p");
        explanation.textContent = result.explanation;

        resultBox.replaceChildren(label, title, explanation);
    });
})();

