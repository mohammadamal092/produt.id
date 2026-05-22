// 1. Data Produk (Bisa ditambah atau diubah sesukamu)
const produkData = [
    {
        id: 1,
        nama: "Laptop ASUS Zenbook 14",
        kategori: "laptop",
        harga: "Rp 15.499.000",
        gambarText: "Gambar Laptop ASUS"
    },
    {
        id: 2,
        nama: "iPhone 15 Pro Max",
        kategori: "hp",
        harga: "Rp 22.999.000",
        gambarText: "Gambar iPhone 15"
    },
    {
        id: 3,
        nama: "Mouse Wireless Logitech",
        kategori: "aksesoris",
        harga: "Rp 250.000",
        gambarText: "Gambar Mouse Logitech"
    },
    {
        id: 4,
        nama: "MacBook Air M2",
        kategori: "laptop",
        harga: "Rp 17.200.000",
        gambarText: "Gambar MacBook Air"
    },
    {
        id: 5,
        nama: "Samsung Galaxy S24 Ultra",
        kategori: "hp",
        harga: "Rp 19.500.000",
        gambarText: "Gambar Samsung S24"
    },
    {
        id: 6,
        nama: "Mechanical Keyboard RGB",
        kategori: "aksesoris",
        harga: "Rp 650.000",
        gambarText: "Gambar Keyboard RGB"
    }
];

// 2. Mengambil Elemen HTML
const catalogGrid = document.getElementById("catalog-grid");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".btn-category");

// 3. Fungsi untuk Menampilkan Produk ke Layar
function tampilkanProduk(produkDiFilter) {
    catalogGrid.innerHTML = ""; // Bersihkan katalog sebelum diisi

    if (produkDiFilter.length === 0) {
        catalogGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #999; margin-top: 2rem;">Produk tidak ditemukan.</p>`;
        return;
    }

    produkDiFilter.forEach(produk => {
        const kartuHtml = `
            <div class="product-card">
                <div class="product-image">${produk.gambarText}</div>
                <div class="product-info">
                    <span class="product-category">${produk.kategori}</span>
                    <h3 class="product-title">${produk.nama}</h3>
                    <p class="product-price">${produk.harga}</p>
                    <button class="btn-detail" onclick="alert('Melihat detail untuk ${produk.nama}')">Lihat Detail</button>
                </div>
            </div>
        `;
        catalogGrid.innerHTML += kartuHtml;
    });
}

// 4. Fungsi Utama untuk Filter Gabungan (Kategori & Search)
function filterKatalog() {
    const teksPencarian = searchInput.value.toLowerCase();
    const tombolAktif = document.querySelector(".btn-category.active");
    const kategoriAktif = tombolAktif.getAttribute("data-category");

    const hasilFilter = produkData.filter(produk => {
        const cocokKategori = (kategoriAktif === "semua" || produk.kategori === kategoriAktif);
        const cocokNama = produk.nama.toLowerCase().includes(teksPencarian);
        return cocokKategori && cocokNama;
    });

    tampilkanProduk(hasilFilter);
}

// 5. Event Listener untuk Input Pencarian (Ketik langsung filter)
searchInput.addEventListener("input", filterKatalog);

// 6. Event Listener untuk Tombol Kategori
categoryButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        // Hilangkan kelas 'active' dari tombol lain, lalu pasang di tombol yang diklik
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");

        // Jalankan filter
        filterKatalog();
    });
});

// 7. Jalankan fungsi pertama kali saat website dibuka
tampilkanProduk(produkData);