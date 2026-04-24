// Mengatur animasi fade-in saat elemen masuk ke viewport
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Logika Gamifikasi & Kustomisasi
let customizationProgress = 0;
let hasChosenColor = false;

function changeColor(hexCode, colorName) {
    // Mengubah representasi visual (Bisa diganti dengan mengubah material di Three.js)
    const carDisplay = document.querySelector('.placeholder-car');
    carDisplay.style.backgroundColor = hexCode;
    
    // Memperbarui UI teks
    document.getElementById('color-name').textContent = colorName;
    
    // Logika Gamifikasi: Memberikan reward/progress
    if (!hasChosenColor) {
        hasChosenColor = true;
        customizationProgress += 100; // Selesai 100% untuk demo ini
        updateProgress();
    }
}

function updateProgress() {
    const progressBar = document.getElementById('progress');
    const rewardMessage = document.getElementById('reward-message');
    
    progressBar.style.width = customizationProgress + '%';
    
    if (customizationProgress === 100) {
        setTimeout(() => {
            rewardMessage.innerHTML = "🎉 Desain Selesai! Kode VIP Anda: <strong>AURA-2026</strong>";
            rewardMessage.style.animation = "pulse 1.5s infinite";
        }, 500); // Sedikit delay agar transisi bar terlihat
    }
}

// Menambahkan animasi pulse di CSS secara dinamis
const style = document.createElement('style');
style.innerHTML = `
    @keyframes pulse {
        0% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.05); opacity: 0.8; }
        100% { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);