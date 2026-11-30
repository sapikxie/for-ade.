const pages = document.querySelectorAll(".page");
const progressBar = document.getElementById("progressBar");
const nextButtons = document.querySelectorAll(".next-button");
const restartButton = document.getElementById("restartButton");
const backgroundMusic = document.getElementById("backgroundMusic");

let currentPage = 0;
let animationFrameId = null;

function playMusic() {
    if (backgroundMusic && backgroundMusic.paused) {
        backgroundMusic.play().catch(function(error) {
            console.log("Musik belum bisa diputar:", error);
        });
    }
}

function showPage(index) {
    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");
    currentPage = index;

    progressBar.style.width =
        ((index + 1) / pages.length) * 100 + "%";

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (index === pages.length - 1) {
        startAeniiAnimation();
    }
}

nextButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        playMusic();

        if (currentPage < pages.length - 1) {
            showPage(currentPage + 1);
        }
    });
});

if (restartButton) {
    restartButton.addEventListener("click", function() {
        showPage(0);
    });
}

// HUJAN HATI
const heartsContainer = document.getElementById("hearts");

function createHeart() {
    if (!heartsContainer) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");

    const symbols = ["💗", "💕", "💖", "♡"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 900);

// ANIMASI HATI DARI TULISAN AENII
function startAeniiAnimation() {
    const canvas = document.getElementById("aeniiCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
    }

    const size = 380;
    canvas.width = size;
    canvas.height = size;

    const particles = [];
    const scale = 125;
    const centerX = size / 2;
    const centerY = size / 2;

    // Membuat pola hati
    for (let y = -1.2; y <= 1.2; y += 0.075) {
        for (let x = -1.2; x <= 1.2; x += 0.075) {
            const equation =
                Math.pow(x * x + y * y - 1, 3) -
                x * x * Math.pow(y, 3);

            if (equation <= 0) {
                particles.push({
                    startX: Math.random() * size,
                    startY: Math.random() * size,
                    targetX: centerX + x * scale,
                    targetY: centerY - y * scale,
                    fontSize: 7 + Math.random() * 5,
                    opacity: 0.5 + Math.random() * 0.5
                });
            }
        }
    }

    const startTime = performance.now();
    const duration = 2800;

    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const ease = 1 - Math.pow(1 - progress, 3);

        // Transparan, mengikuti background website
        ctx.clearRect(0, 0, size, size);

        particles.forEach(function(particle) {
            const x = particle.startX +
                (particle.targetX - particle.startX) * ease;

            const y = particle.startY +
                (particle.targetY - particle.startY) * ease;

            ctx.globalAlpha = particle.opacity;
            ctx.fillStyle = "#e85d91";
            ctx.font = `bold ${particle.fontSize}px Arial`;
            ctx.textAlign = "center";

            ctx.fillText("AENII", x, y);
        });

        ctx.globalAlpha = 1;

        if (progress < 1) {
            animationFrameId = requestAnimationFrame(animate);
        } else {
            animationFrameId = null;
        }
    }

    animationFrameId = requestAnimationFrame(animate);
}