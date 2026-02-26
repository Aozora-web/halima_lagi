// Membuat Awan Secara Acak (Tetap sama)
function createClouds() {
    for (let i = 0; i < 5; i++) {
        let cloud = document.createElement('div');
        cloud.className = 'cloud';
        let size = Math.random() * 100 + 100;
        cloud.style.width = size + 'px';
        cloud.style.height = (size/2) + 'px';
        cloud.style.top = Math.random() * 40 + '%';
        cloud.style.left = Math.random() * 100 + 'vw';
        cloud.style.animationDuration = (Math.random() * 20 + 30) + 's';
        cloud.style.animationDelay = (Math.random() * 10) + 's';
        document.body.appendChild(cloud);
    }
}

// Fungsi Daun Jatuh Samar-samar
function createLeaves() {
    const leafCount = 7; 
    for (let i = 0; i < leafCount; i++) {
        let leaf = document.createElement('div');
        leaf.className = 'leaf';
        
        leaf.style.left = Math.random() * 100 + 'vw';
        leaf.style.animationDuration = (Math.random() * 10 + 10) + 's';
        leaf.style.animationDelay = (Math.random() * 15) + 's';
        
        document.body.appendChild(leaf);
    }
}

// Navigasi Halaman & Putar Lagu
function nextPage(n) {
    // Memutar musik saat tombol/stiker pertama kali ditekan
    let music = document.getElementById("bg-music");
    if (music.paused) {
        music.play();
    }

    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById('sec' + n).classList.add('active');

    const bg = document.getElementById('bg');
    switch(n) {
        case 1: bg.style.background = "linear-gradient(to bottom, #2d3436 0%, #d63031 30%, #fdcb6e 70%, #ff7675 100%)"; break;
        case 2: bg.style.background = "linear-gradient(to bottom, #a18cd1 0%, #fbc2eb 100%)"; break;
        case 3: bg.style.background = "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)"; break;
        case 4: bg.style.background = "linear-gradient(to bottom, #74ebd5 0%, #9face6 100%)"; break;
        case 5: bg.style.background = "linear-gradient(to bottom, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)"; break;
    }
}

// Jalankan saat load
window.onload = () => {
    createClouds();
    createLeaves(); 
};