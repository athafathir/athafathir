// Lightbox Modal Script
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("caption-modal");

// Tambahkan event listener ke setiap gambar di galeri
document.querySelectorAll(".grid-item img").forEach(img => {
    img.addEventListener("click", function() {
        if(modal && modalImg && captionText) {
            modal.style.display = "block";
            modalImg.src = this.src;
            captionText.innerHTML = this.alt;
        }
    });
});

// Tombol Close (X)
const span = document.getElementsByClassName("close")[0];
if(span) {
    span.onclick = function() {
        modal.style.display = "none";
    }
}

// Tutup modal jika area luar gambar diklik
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
// ==========================================
// 1. LIGHTBOX MODAL (UNTUK GALERI FOTO)
// ==========================================
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("caption-modal");

if (modal && modalImg && captionText) {
    document.querySelectorAll(".grid-item img").forEach(img => {
        img.addEventListener("click", function() {
            modal.style.display = "block";
            modalImg.src = this.src;
            captionText.innerHTML = this.alt;
        });
    });

    const span = document.getElementsByClassName("close")[0];
    if (span) {
        span.onclick = function() {
            modal.style.display = "none";
        }
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
}

// ==========================================
// 2. AUDIO LATAR BELAKANG & PERSISTENT STATE
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    // Buat elemen audio secara otomatis jika belum ada di HTML
    let audio = document.getElementById("bg-audio");
    if (!audio) {
        audio = document.createElement("audio");
        audio.id = "bg-audio";
        audio.loop = true;
        
        // GANTI "namalagu.mp3" DENGAN NAMA FILE MP3 KAMU
        audio.src = "jepang.mp3.mp3"; 
        
        document.body.appendChild(audio);
    }

    // Buat widget tombol musik melayang di pojok kanan bawah
    let audioWidget = document.getElementById("audio-widget");
    if (!audioWidget) {
        audioWidget = document.createElement("div");
        audioWidget.id = "audio-widget";
        audioWidget.innerHTML = `
            <button id="audio-toggle-btn" title="Putar/Hentikan Musik">
                <span id="audio-icon">🔇</span> <span id="audio-text">Musik Off</span>
            </button>
        `;
        document.body.appendChild(audioWidget);
    }

    const toggleBtn = document.getElementById("audio-toggle-btn");
    const audioIcon = document.getElementById("audio-icon");
    const audioText = document.getElementById("audio-text");

    // Ambil status pemutaran musik sebelumnya dari localStorage
    let isPlaying = localStorage.getItem("audio_playing") === "true";
    let savedTime = parseFloat(localStorage.getItem("audio_time")) || 0;

    audio.currentTime = savedTime;

    if (isPlaying) {
        audio.play().then(() => {
            audioIcon.textContent = "🔊";
            audioText.textContent = "Musik On";
        }).catch(err => {
            console.log("Autoplay diblokir oleh browser:", err);
            isPlaying = false;
            localStorage.setItem("audio_playing", "false");
        });
    }

    // Simpan posisi waktu lagu setiap detik ke localStorage
    setInterval(() => {
        if (!audio.paused) {
            localStorage.setItem("audio_time", audio.currentTime);
        }
    }, 1000);

    // Kontrol tombol saat diklik
    audioWidget.addEventListener("click", function() {
        if (audio.paused) {
            audio.play().then(() => {
                audioIcon.textContent = "🔊";
                audioText.textContent = "Musik On";
                localStorage.setItem("audio_playing", "true");
            }).catch(err => {
                alert("Gagal memutar audio: Pastikan file MP3 sudah ada dan benar.");
            });
        } else {
            audio.pause();
            audioIcon.textContent = "🔇";
            audioText.textContent = "Musik Off";
            localStorage.setItem("audio_playing", "false");
        }
    });
});