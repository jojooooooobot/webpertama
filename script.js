// Fungsi Navigasi Halaman
function navigasi(idHalaman) {
    // Sembunyikan semua kontainer
    const semuaHalaman = document.querySelectorAll('.container');
    semuaHalaman.forEach(halaman => halaman.classList.add('hidden'));

    // Tampilkan halaman yang dituju
    document.getElementById(idHalaman).classList.remove('hidden');
}

// Fungsi Panggil Game
function playGame(tipe) {
    navigasi('page-play-area');
    const container = document.getElementById('game-canvas-container');
    container.innerHTML = ""; // Bersihkan area game sebelumnya

    if(tipe === 'snake') startSnake(container);
    if(tipe === 'logic') startLogic(container);
    if(tipe === 'mole') startMole(container);
    if(tipe === 'memory') startMemory(container);
    if(tipe === 'catur') startCatur(container);
}

// --- LOGIKA GAME (Snake sebagai contoh) ---
function startSnake(parent) {
    parent.innerHTML = `<canvas id="c" width="300" height="300" style="border:2px solid #ddd"></canvas>`;
    // ... sisa logika snake sama seperti sebelumnya ...
}

// Tambahkan fungsi startLogic, startMole, dll di bawah sini