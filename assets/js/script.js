document.addEventListener("DOMContentLoaded", () => {
    // Element untuk Loading Screen
    const loaderScreen = document.getElementById("loader-screen");
    const loaderProgress = document.getElementById("loader-progress");
    const loaderPercent = document.getElementById("loader-percent");

    // Element untuk Welcome Modal & Musik
    const welcomeModal = document.getElementById("welcome-modal");
    const musicBtn = document.getElementById("music-btn");
    const musicIcon = document.getElementById("music-icon");
    const bgMusic = document.getElementById("bg-music");

    /* 
      👉 PERBAIKAN DI SINI:
      Kita ambil semua tombol welcome berdasarkan class-nya, bukan ID tunggal lagi.
    */
    const welcomeOptionButtons = document.querySelectorAll(".welcome-option-btn");

    // Pastikan welcome modal disembunyikan dulu saat loading berjalan
    welcomeModal.classList.add("modal-hidden");

    // SIMULASI LOADING BAR
    let width = 0;
    const loadingInterval = setInterval(() => {
        if (width >= 100) {
            clearInterval(loadingInterval);

            // Pas loading selesai (100%):
            setTimeout(() => {
                // 1. Hilangkan loading screen dengan smooth
                loaderScreen.classList.add("loader-fade-out");

                // 2. Munculkan welcome modal sapaan
                welcomeModal.classList.remove("modal-hidden");
            }, 600); // Jeda sejenak demi efek dramatis
        } else {
            // Naikkan persentase secara acak agar terasa natural seperti loading asli
            width += Math.floor(Math.random() * 7) + 5;
            if (width > 100) width = 100;

            loaderProgress.style.width = width + "%";
            loaderPercent.innerText = width + "%";
        }
    }, 100); // Kecepatan update bar (setiap 100ms)


    // ================= LOGIKA TOMBOL & MODAL SOSMED =================

    /* 
      👉 PERBAIKAN DI SINI:
      Lakukan looping pada ketiga tombol agar semuanya bisa menutup modal & menyalakan musik
    */
    welcomeOptionButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // 1. Sembunyikan modal
            welcomeModal.classList.add("modal-hidden");

            // 2. Tampilkan tombol kontrol musik
            musicBtn.classList.add("show-btn");

            // 3. Putar musik otomatis
            bgMusic.play().catch(error => {
                console.log("Gagal memutar audio: ", error);
            });
        });
    });

    // Toggle Musik (Play/Pause)
    musicBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicIcon.classList.remove("fa-music");
            musicIcon.classList.add("fa-pause", "rotate");
        } else {
            bgMusic.pause();
            musicIcon.classList.remove("fa-pause", "rotate");
            musicIcon.classList.add("fa-music");
        }
    });

    // 2. Logika Modal Sosmed Dinamis
    const sosmedModal = document.getElementById("sosmed-modal");
    const closeSosmedBtn = document.getElementById("close-sosmed-btn");
    const modalTitle = document.getElementById("modal-title");
    const modalImg = document.getElementById("modal-img");
    const visitBtn = document.getElementById("visit-btn");
    const cardTriggers = document.querySelectorAll(".btn-trigger");

    cardTriggers.forEach(card => {
        card.addEventListener("click", (e) => {
            e.preventDefault();
            const title = card.getAttribute("data-title");
            const imgSrc = card.getAttribute("data-img");
            const targetUrl = card.getAttribute("data-url");

            modalTitle.innerText = title;
            modalImg.setAttribute("src", imgSrc);
            visitBtn.setAttribute("href", targetUrl);
            sosmedModal.classList.remove("modal-hidden");
        });
    });

    closeSosmedBtn.addEventListener("click", () => {
        sosmedModal.classList.add("modal-hidden");
    });

    sosmedModal.addEventListener("click", (e) => {
        if (e.target === sosmedModal) {

            sosmedModal.classList.add("modal-hidden");
        }
    });
});