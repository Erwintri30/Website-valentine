document.addEventListener("DOMContentLoaded", function () {

    // === PAGE NAVIGATION ===
    window.nextPage = function () {
        document.getElementById("page1").classList.remove("active");
        document.getElementById("page2").classList.add("active");
        launchConfetti();

         const music = document.getElementById("bgMusic");
         music.volume = 0.5;  // atur volume (0.0 - 1.0)
        music.play();
    };

    window.backPage = function () {
        document.getElementById("page2").classList.remove("active");
        document.getElementById("page1").classList.add("active");
        const music = document.getElementById("bgMusic");
        music.pause();
        music.currentTime = 0;
    };



// ===== CAROUSEL =====

let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function updateCarousel() {

    slides.forEach(slide => {
        slide.classList.remove("active", "next", "prev");
    });

    let prev = (currentSlide - 1 + slides.length) % slides.length;
    let next = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
    slides[next].classList.add("next");
    slides[prev].classList.add("prev");
}

// Auto geser tiap 3 detik
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
}, 2500);

// Start
updateCarousel();
});


function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = ["💖","💕","💘","💗","💞"][Math.floor(Math.random()*5)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 3) + "s";
    heart.style.fontSize = (18 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);

// confenti
function launchConfetti() {

    const colors = [
        "#ff3f6c",
        "#ff1744",
        "#ff9800",
        "#ffeb3b",
        "#4caf50",
        "#2196f3",
        "#9c27b0",
        "#ffffff"
    ];

    const corners = [
        { x: 0, y: 0 }, // kiri atas
        { x: window.innerWidth, y: 0 }, // kanan atas
        { x: 0, y: window.innerHeight }, // kiri bawah
        { x: window.innerWidth, y: window.innerHeight } // kanan bawah
    ];

    corners.forEach(corner => {

        for (let i = 0; i < 60; i++) {   // ⬅️ LEBIH BANYAK (dari 25 jadi 60)

            const confetti = document.createElement("div");
            confetti.classList.add("confetti");

            // warna random
            confetti.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            // ukuran random biar variatif
            const size = 15 + Math.random() * 12;
            confetti.style.width = size + "px";
            confetti.style.height = size * 1.4 + "px";

            // posisi awal
            confetti.style.left = corner.x + "px";
            confetti.style.top = corner.y + "px";

            // JARAK LEMPAR LEBIH JAUH
            const angle = Math.random() * 2 * Math.PI;
            const distance = 900 + Math.random() * 600; // ⬅️ JAUH BANGET

            const xMove = Math.cos(angle) * distance;
            const yMove = Math.sin(angle) * distance;

            confetti.style.setProperty("--x", xMove + "px");
            confetti.style.setProperty("--y", yMove + "px");

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 4500);
        }
    });
}
