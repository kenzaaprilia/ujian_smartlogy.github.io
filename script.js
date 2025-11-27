document.addEventListener('DOMContentLoaded', function() {
    // --- Elemen Modal ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const modal = document.getElementById('product-detail-modal');
    const closeButton = modal.querySelector('.close-button');
    const modalImage = document.getElementById('modal-product-image');
    const modalName = document.getElementById('modal-product-name');
    const modalDescription = document.getElementById('modal-product-description');
    const modalPrice = document.getElementById('modal-product-price');
    const modalAddToCartButton = modal.querySelector('.modal-add-to-cart');
    const modalCloseButton = modal.querySelector('.modal-close-btn');
    
    // --- Elemen Notifikasi Keranjang (jika ada, tambahkan di sini) ---
    const cartIcon = document.querySelector('.cart-icon');
    let cartCount = 0; // Inisialisasi jumlah item di keranjang


    // Fungsi untuk memformat angka menjadi mata uang Rupiah
    function formatCurrency(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    }

    // Fungsi untuk menyembunyikan modal
    function hideModal() {
        modal.classList.remove('show');
        document.body.style.overflow = ''; // Mengaktifkan scroll kembali
    }

    // Fungsi untuk menampilkan modal
    function showModal(productName, productPrice, productDescription, productImageSrc) {
        modalImage.src = productImageSrc;
        modalName.textContent = productName;
        modalDescription.textContent = productDescription;
        modalPrice.textContent = formatCurrency(productPrice);

        // Set data attributes untuk tombol "Tambah ke Keranjang" di modal
        modalAddToCartButton.setAttribute('data-product-name', productName);
        modalAddToCartButton.setAttribute('data-product-price', productPrice);
        modalAddToCartButton.setAttribute('data-product-description', productDescription);
        modalAddToCartButton.setAttribute('data-product-image', productImageSrc); // Penting untuk menyimpan informasi gambar
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Menonaktifkan scroll saat modal terbuka
    }

    // Event listener untuk setiap tombol "Tambah ke Keranjang" / "Lihat Detail" di kartu produk
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            // event.preventDefault(); // Tidak perlu jika tombol bukan link navigasi
            
            const productName = this.dataset.productName;
            const productPrice = parseFloat(this.dataset.productPrice);
            const productDescription = this.dataset.productDescription;
            const productImageSrc = this.dataset.productImage;

            showModal(productName, productPrice, productDescription, productImageSrc);
        });
    });

    // Event listener untuk tombol tutup (X)
    closeButton.addEventListener('click', hideModal);

    // Event listener untuk tombol "Lanjutkan Belanja" di modal
    modalCloseButton.addEventListener('click', hideModal);

    // Event listener untuk klik di luar konten modal
    modal.addEventListener('click', function(event) {
        if (event.target === modal) { // Pastikan klik terjadi langsung pada overlay modal, bukan isinya
            hideModal();
        }
    });

    // Event listener untuk tombol ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            hideModal();
        }
    });

    // Event listener untuk tombol "Tambah ke Keranjang" di dalam modal
    modalAddToCartButton.addEventListener('click', function() {
        const productName = this.dataset.productName;
        const productPrice = parseFloat(this.dataset.productPrice);
        const productImage = this.dataset.productImage; // Mendapatkan URL gambar

        // --- Logika Menambahkan ke Keranjang ---
        // Anda bisa menambahkan item ke array keranjang, localStorage, atau mengirim ke server
        console.log(`Produk "${productName}" (Rp ${formatCurrency(productPrice)}) dengan gambar ${productImage} telah ditambahkan ke keranjang.`);

        // Contoh: Menambah jumlah di ikon keranjang (jika Anda memiliki elemen .cart-count)
        cartCount++;
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
            cartCountElement.style.display = 'block'; // Tampilkan jika ada item
        } else {
            // Jika .cart-count belum ada, buat dan tambahkan
            const newCartCountElement = document.createElement('span');
            newCartCountElement.classList.add('cart-count');
            newCartCountElement.textContent = cartCount;
            cartIcon.appendChild(newCartCountElement);
        }

        // Opsional: Berikan feedback ke user
        alert(`"${productName}" telah ditambahkan ke keranjang Anda!`);

        // Sembunyikan modal setelah menambahkan ke keranjang
        hideModal();
    });

    // --- LOGIKA LAIN YANG MUNGKIN DIPERLUKAN ---

    // Contoh: Smooth Scrolling untuk navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Opsional: Menghapus kelas 'active' dari semua link dan menambahkannya ke link yang diklik
            document.querySelectorAll('.nav-links li a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Opsional: Menambahkan kelas 'active' ke link navigasi saat scroll
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('.nav-links li');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Menyesuaikan offset untuk deteksi yang lebih baik
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(li => {
            li.querySelector('a').classList.remove('active');
            if (li.querySelector('a').getAttribute('href').includes(current)) {
                li.querySelector('a').classList.add('active');
            }
        });
    });

});