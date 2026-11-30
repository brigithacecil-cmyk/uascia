
// =====================================
// 1. MENU NAVIGASI
// =====================================

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const tujuan = document.querySelector(this.getAttribute('href'));

        if (tujuan) {
            e.preventDefault();

            tujuan.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            closeMenu();
        }
    });
});


// =====================================
// 2. TOMBOL MENU HP
// =====================================

function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('show');
}

function closeMenu() {
    document.getElementById('navMenu').classList.remove('show');
}


// =====================================
// 3. TOMBOL JELAJAHI WISATA
// =====================================

document.querySelectorAll('a[href="#destinasi"]').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();

        document.getElementById('destinasi').scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// =====================================
// 4. TOMBOL TENTANG KAMI
// =====================================

document.querySelectorAll('a[href="#tentang"]').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();

        document.getElementById('tentang').scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// =====================================
// 5. TOMBOL DETAIL DESTINASI
// =====================================

// Pastikan tombol Detail pada kartu menggunakan:
// onclick="showDetail(index)"

function showDetail(index) {
    const item = destinations[index];

    if (!item) return;

    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalTitle').textContent = item.name;
    document.getElementById('modalCategory').textContent = item.category;
    document.getElementById('modalDescription').textContent =
        item.description + ' Lokasi: ' + item.location;

    document.getElementById('modalMap').href = item.map;

    document.getElementById('detailModal').style.display = 'flex';

    document.body.style.overflow = 'hidden';
}


// =====================================
// 6. TOMBOL TUTUP DETAIL
// =====================================

function closeModal() {
    document.getElementById('detailModal').style.display = 'none';

    document.body.style.overflow = 'auto';
}

function closeModalOutside(event) {
    if (event.target.id === 'detailModal') {
        closeModal();
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});


// =====================================
// 7. TOMBOL FILTER KATEGORI
// =====================================

function filterCategory(category, button) {
    selectedCategory = category;

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    button.classList.add('active');

    renderDestinations();
}


// =====================================
// 8. TOMBOL KATEGORI
// =====================================

function goToCategory(category) {

    selectedCategory = category;

    document.getElementById('searchInput').value = '';

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.textContent.trim() === category
        );
    });

    renderDestinations();

    document.getElementById('destinasi').scrollIntoView({
        behavior: 'smooth'
    });
}


// =====================================
// 9. TOMBOL PENCARIAN
// =====================================

document.getElementById('searchInput').addEventListener('input', function() {
    renderDestinations();
});


// =====================================
// 10. TOMBOL KIRIM PESAN
// =====================================

document.getElementById('contactForm').addEventListener('submit', function(event) {

    event.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    if (nama === '' || email === '' || pesan === '') {
        alert('Mohon lengkapi semua data!');
        return;
    }

    alert(
        'Terima kasih ' + nama +
        '! Pesan Anda berhasil diproses.'
    );

    this.reset();
});


// =====================================
// 11. TOMBOL KEMBALI KE HOME
// =====================================

document.querySelector('.logo').addEventListener('click', function(e) {

    e.preventDefault();

    document.getElementById('home').scrollIntoView({
        behavior: 'smooth'
    });

});


// =====================================
// 12. AKTIFKAN WEBSITE
// =====================================

renderDestinations();

console.log('Explore Palu berhasil dijalankan!');
