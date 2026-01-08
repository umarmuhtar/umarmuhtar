// Data Materi (Bisa Anda tambahkan sendiri nantinya)
const materiData = {
    1: {
        title: "Pertemuan 1: Kedudukan dan Fungsi Bahasa Indonesia",
        content: `
            <p>Bahasa Indonesia memiliki dua kedudukan utama di negara kita, yaitu sebagai Bahasa Nasional dan Bahasa Negara. Keduanya memiliki landasan hukum dan fungsi yang berbeda.</p>
            
            <h3>1. Sebagai Bahasa Nasional</h3>
            <p>Kedudukan ini bersumber dari Sumpah Pemuda 1928. Fungsinya meliputi:</p>
            <ul>
                <li>Lambang kebanggaan nasional.</li>
                <li>Lambang identitas nasional.</li>
                <li>Alat pemersatu berbagai suku bangsa.</li>
                <li>Alat komunikasi antardaerah dan antarbudaya.</li>
            </ul>

            <h3>2. Sebagai Bahasa Negara</h3>
            <p>Kedudukan ini bersumber dari UUD 1945 Bab XV Pasal 36. Fungsinya meliputi:</p>
            <ul>
                <li>Bahasa resmi kenegaraan.</li>
                <li>Bahasa pengantar dalam dunia pendidikan.</li>
                <li>Alat perhubungan di tingkat nasional untuk kepentingan perencanaan dan pelaksanaan pembangunan.</li>
                <li>Alat pengembangan kebudayaan, ilmu pengetahuan, dan teknologi.</li>
            </ul>
        `
    },
    2: {
        title: "Pertemuan 2: Ejaan Bahasa Indonesia (EYD V)",
        content: `
            <p>Materi ini mengacu pada pedoman terbaru, yaitu Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V (terbaru setelah PUEBI).</p>
            
            <h3>Fokus Pembelajaran:</h3>
            <ul>
                <li><strong>Penggunaan Huruf Kapital:</strong> Kapan harus digunakan pada nama jabatan, nama geografi, dan judul.</li>
                <li><strong>Penggunaan Huruf Miring:</strong> Untuk judul buku, nama ilmiah, atau kata asing yang belum diserap.</li>
                <li><strong>Penulisan Kata:</strong> Kata depan (di, ke) vs awalan (di-, ke-), partikel, dan singkatan.</li>
                <li><strong>Tanda Baca:</strong> Penggunaan tanda titik, koma, titik dua, dan tanda hubung yang sering keliru.</li>
            </ul>
        `
    },
    3: {
        title: "Pertemuan 3: Diksi (Pilihan Kata)",
        content: `
            <p>Diksi bukan sekadar memilih kata-kata indah, melainkan memilih kata yang paling tepat dan selaras untuk mengungkapkan gagasan agar pesan tersampaikan dengan efektif.</p>

            <h3>Syarat Ketepatan Diksi:</h3>
            <ul>
                <li>Dapat membedakan makna denotasi (makna sebenarnya) dan konotasi (makna kiasan).</li>
                <li>Dapat membedakan kata-kata yang bersinonim (mirip makna tapi beda penggunaan, misal: 'melihat' vs 'memandang').</li>
                <li>Waspada terhadap penggunaan kata-kata asing atau daerah jika ada padanan Indonesianya.</li>
                <li>Memperhatikan konteks sosial kepada siapa kata tersebut diucapkan (Bahasa baku vs tidak baku).</li>
            </ul>
        `
    }
    // Tambahkan materi 4, 5, dst di sini...
};

// Fungsi untuk menampilkan detail materi
function showContent(id) {
    const gridMateri = document.getElementById('grid-materi');
    const contentViewer = document.getElementById('content-viewer');
    const detailArea = document.getElementById('materi-detail');

    // Isi konten
    detailArea.innerHTML = `
        <h2>${materiData[id].title}</h2>
        <div class="content-body">${materiData[id].content}</div>
    `;
    
    // Animasi perpindahan
    gridMateri.classList.add('hidden');
    contentViewer.classList.remove('hidden');
    
    // Scroll ke bagian atas viewer agar user langsung melihat judul
    document.getElementById('daftar-materi').scrollIntoView({behavior: "smooth"});
}

// Fungsi untuk kembali ke daftar kartu
function hideContent() {
    const gridMateri = document.getElementById('grid-materi');
    const contentViewer = document.getElementById('content-viewer');

    contentViewer.classList.add('hidden');
    gridMateri.classList.remove('hidden');
    
    // Scroll kembali ke area daftar materi
    document.getElementById('daftar-materi').scrollIntoView({behavior: "smooth"});
}