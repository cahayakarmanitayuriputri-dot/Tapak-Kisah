// Data Konstanta
const BASE_PRICES = {
    'Bali': 4176000,
    'Yogyakarta': 2755000,
    'Sumba': 3037750,
    'Medan': 4625500,
    'Lombok': 3987500, 
};

// Data Detail Tur (Termasuk Fotografer Profesional)
const TOUR_DETAILS = {
    'Bali': {
        duration: '3 Hari / 2 Malam',
        description: 'Jelajahi keindahan budaya, pantai pasir putih, dan sawah terasering ikonik di Bali. Termasuk kunjungan ke Pura Uluwatu, Ubud Monkey Forest, dan Pantai Seminyak.',
        itinerary: [
            'Hari 1: Kedatangan, Check-in, Pura Uluwatu & Tari Kecak',
            'Hari 2: Wisata Budaya Ubud (Sawah Terasering & Monkey Forest)',
            'Hari 3: Belanja oleh-oleh & Keberangkatan'
        ],
        includes: ['Hotel 4 Bintang', 'Transportasi AC', 'Tiket Masuk Utama', 'Fotografer Profesional'],
        excludes: ['Tiket Pesawat', 'Makan Siang/Malam', 'Asuransi Perjalanan']
    },
    'Yogyakarta': {
        duration: '3 Hari / 2 Malam',
        description: 'Petualangan budaya di jantung Jawa, penuh sejarah, seni, dan keramahan. Jelajahi peninggalan Mataram Kuno dan kehidupan seni modern.',
        itinerary: [
            'Hari 1: Kedatangan, Candi Prambanan & Malioboro',
            'Hari 2: Sunrise Borobudur & Jelajah Goa Jomblang/Pindul (Opsional)',
            'Hari 3: Keraton Yogyakarta, Pusat Batik & Keberangkatan'
        ],
        includes: ['Hotel 3 Bintang', 'Transportasi AC', 'Tiket Masuk Utama', 'Fotografer Profesional'],
        excludes: ['Tiket Pesawat', 'Makan Siang/Malam', 'Biaya Opsional Goa']
    },
    'Sumba': {
        duration: '4 Hari / 3 Malam',
        description: 'Nikmati padang savana yang megah, pantai-pantai tersembunyi, dan tradisi unik masyarakat Sumba. Pengalaman otentik yang tak terlupakan.',
        itinerary: [
            'Hari 1: Kedatangan, Bukti Warinding & Air Terjun Tanggedu',
            'Hari 2: Kampung Adat Ratenggaro & Pantai Weekuri',
            'Hari 3: Padang Savana Puru Kambera & Pantai Mandorak',
            'Hari 4: Souvenir Shop & Keberangkatan'
        ],
        includes: ['Hotel & Resort Unik', 'Mobil 4x4 Khusus', 'Pemandu Lokal Berpengalaman', 'Fotografer Profesional'],
        excludes: ['Tiket Pesawat', 'Pengeluaran Pribadi', 'Tipping Guide']
    },
    'Medan': {
        duration: '3 Hari / 2 Malam',
        description: 'Jelajahi keindahan Danau Toba yang memukau dan warisan kuliner yang kaya di jantung Sumatera Utara.',
        itinerary: [
            'Hari 1: Kedatangan, Danau Toba (Parapat) & Pulau Samosir',
            'Hari 2: Air Terjun Sipiso-piso & Berastagi',
            'Hari 3: Istana Maimun & Pusat Kuliner Medan'
        ],
        includes: ['Hotel 3 Bintang', 'Kapal Ferry Danau Toba', 'Tour Guide Lokal', 'Fotografer Profesional'],
        excludes: ['Tiket Pesawat', 'Biaya Makan Malam', 'Penyeberangan Tambahan']
    },
    'Lombok': {
        duration: '3 Hari / 2 Malam',
        description: 'Nikmati keindahan pantai dan gunung Rinjani di Pulau Seribu Masjid. Rasakan kehangatan budaya suku Sasak.',
        itinerary: [
            'Hari 1: Kedatangan, Pantai Kuta Mandalika & Desa Sade (Suku Sasak)',
            'Hari 2: Snorkeling di Gili Trawangan',
            'Hari 3: Mataram City Tour & Keberangkatan'
        ],
        includes: ['Hotel di Senggigi', 'Sewa Alat Snorkeling Gili', 'Kapal Cepat Gili', 'Fotografer Profesional'],
        excludes: ['Tiket Pesawat', 'Pengeluaran Pribadi', 'Asuransi']
    }
};

const INSTALLMENT_DP_PERCENT = 0.30; // 30% Down Payment

// Variabel Global untuk Menampung Data Booking yang Sedang Diproses
let currentBooking = {};

// DOM Elements
const bookingModal = document.getElementById('booking-modal');
const modalTourName = document.getElementById('modal-tour-name');
// const photographerSelect = document.getElementById('photographer'); // Dihapus
// const photographerExpInfo = document.getElementById('photographer-exp-info'); // Dihapus
// const photographerSelectArea = document.getElementById('photographer-select-area'); // Dihapus
const installmentInfo = document.getElementById('installment-info');
const tripsList = document.getElementById('trips-list');
const dateInput = document.getElementById('date');
const detailModal = document.getElementById('detail-modal'); 

// --- Inisialisasi Saat Halaman Dimuat ---

document.addEventListener('DOMContentLoaded', () => {
    // Menghapus: populatePhotographerOptions();
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    renderMyTrips();
});

// Fungsi untuk format mata uang Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// --- FUNGSI MODAL DETAIL ---

window.openDetailModal = function(tourName) {
    const detail = TOUR_DETAILS[tourName];
    const basePrice = BASE_PRICES[tourName];
    
    if (!detail || !basePrice) {
        alert("Detail paket tidak ditemukan.");
        return;
    }
    
    document.getElementById('detail-modal-title').textContent = `Detail Tur: ${tourName}`;
    document.getElementById('detail-duration').textContent = detail.duration;
    document.getElementById('detail-description').textContent = detail.description;
    document.getElementById('detail-price').textContent = formatRupiah(basePrice);
    
    const renderList = (elementId, items) => {
        const listElement = document.getElementById(elementId);
        listElement.innerHTML = '';
        items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            listElement.appendChild(li);
        });
    };
    
    renderList('detail-itinerary-list', detail.itinerary);
    renderList('detail-includes-list', detail.includes);
    renderList('detail-excludes-list', detail.excludes);
    
    document.getElementById('detail-booking-button').dataset.tourName = tourName;

    detailModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

window.closeDetailModal = function() {
    detailModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

window.handleDetailBooking = function(buttonElement) {
    const tourName = buttonElement.dataset.tourName;
    closeDetailModal(); 
    openBookingModal(tourName); 
}

// --- FUNGSI MODAL BOOKING ---

window.openBookingModal = function(tourName) {
    document.getElementById('booking-form').reset();
    document.body.style.overflow = 'hidden';
    bookingModal.classList.remove('hidden');

    const duration = tourName === 'Sumba' ? 4 : 3;

    currentBooking = {
        tourName: tourName,
        basePrice: BASE_PRICES[tourName],
        durationDays: duration, 
        // photographerFee dihapus
        totalPrice: 0,
        firstPayment: 0,
        installments: 0,
        paidInstallments: 0,
        status: 'Pending',
    };
    
    modalTourName.textContent = `Pesan Tur: ${tourName}`;
    displayPaymentSummary(); 
    
    // Menghapus: updatePhotographerChoice();
    updatePaymentType();
};

window.closeBookingModal = function() {
    bookingModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    currentBooking = {}; 
};

window.updatePaymentType = function() {
    const paymentType = document.querySelector('input[name="payment-type"]:checked').value;
    const isInstallment = paymentType === 'Cicil';
    
    installmentInfo.classList.toggle('hidden', !isInstallment);
    
    confirmBookingDetails(true);
};

// Fungsi fotografer dihapus

window.confirmBookingDetails = function(isUpdate = false) {
    const date = dateInput.value;
    const participants = parseInt(document.getElementById('participants').value);
    const paymentType = document.querySelector('input[name="payment-type"]:checked').value;
    
    if (!isUpdate && (!date || participants < 1 || isNaN(participants))) {
        alert("Mohon lengkapi Tanggal Perjalanan dan Jumlah Peserta.");
        return;
    }
    
    // --- Logika Perhitungan Disederhanakan (Tanpa Fotografer Fee) ---
    const tourCost = currentBooking.basePrice * participants;
    const totalPrice = tourCost; // Total Harga = Biaya Tur
    // --- End Logika Sederhana ---
    
    let firstPayment = totalPrice; 
    let installments = 0; 
    let status = 'Lunas';
    
    if (paymentType === 'Cicil') {
        firstPayment = Math.ceil(totalPrice * INSTALLMENT_DP_PERCENT);
        const remaining = totalPrice - firstPayment;
        installments = Math.ceil(remaining / 3); 
        status = 'Cicilan Berjalan';
    }

    // Update object currentBooking (menghapus field fotografer)
    currentBooking.date = date;
    currentBooking.participants = participants;
    currentBooking.tourCost = tourCost;
    currentBooking.totalPrice = totalPrice;
    currentBooking.firstPayment = firstPayment;
    currentBooking.installments = installments;
    currentBooking.status = status;
    currentBooking.paymentType = paymentType;
    currentBooking.paidInstallments = paymentType === 'Lunas' ? 0 : 1; 

    displayPaymentSummary();
    
    if (!isUpdate) {
        processPayment();
    }
};

function displayPaymentSummary() {
    const participants = currentBooking.participants || 1;
    const tourCost = currentBooking.tourCost || currentBooking.basePrice * participants || 0;
    const totalPrice = currentBooking.totalPrice || tourCost; // Tanpa biaya fotografer
    const firstPayment = currentBooking.firstPayment || totalPrice;
    const paymentType = currentBooking.paymentType || 'Lunas';
    const installments = currentBooking.installments || 0;
    
    document.getElementById('summary-base-price').textContent = formatRupiah(tourCost);
    // document.getElementById('summary-photographer-fee') dihapus dari HTML
    document.getElementById('summary-total-price').textContent = formatRupiah(totalPrice);
    document.getElementById('payment-type-label').textContent = paymentType === 'Lunas' ? 'Lunas' : 'DP 30%';
    document.getElementById('summary-due').textContent = formatRupiah(firstPayment);

    const installmentDetailsElement = document.getElementById('summary-installment-details');
    if (paymentType === 'Cicil') {
        installmentDetailsElement.textContent = `Sisa pembayaran: ${formatRupiah(totalPrice - firstPayment)}. Dibagi menjadi 3x cicilan sebesar ${formatRupiah(installments)} per cicilan.`;
        installmentDetailsElement.classList.remove('hidden');
    } else {
        installmentDetailsElement.classList.add('hidden');
    }
}

function processPayment() {
    const newBooking = { ...currentBooking, bookingId: Date.now() }; 
    
    const bookings = JSON.parse(localStorage.getItem('tapakKisahBookings')) || [];
    
    bookings.push(newBooking);
    
    localStorage.setItem('tapakKisahBookings', JSON.stringify(bookings));
    
    alert(`Pemesanan ${currentBooking.tourName} berhasil dikonfirmasi! Pembayaran Awal (${currentBooking.paymentType}): ${formatRupiah(currentBooking.firstPayment)}.`);
    
    closeBookingModal();
    renderMyTrips();
    
    document.getElementById('my-trips').scrollIntoView({ behavior: 'smooth' });
}

function renderMyTrips() {
    const bookings = JSON.parse(localStorage.getItem('tapakKisahBookings')) || [];
    
    if (bookings.length === 0) {
        tripsList.innerHTML = '<p style="text-align:center; grid-column: 1 / -1;">Belum ada perjalanan yang dipesan. Mulai jelajahi sekarang!</p>';
        return;
    }
    
    tripsList.innerHTML = ''; 
    
    bookings.forEach(booking => {
        const remainingInstallments = 4 - booking.paidInstallments; 
        const isCompleted = booking.paidInstallments === 4 || booking.paymentType === 'Lunas';
        
        if (booking.paidInstallments === 4 && booking.status !== 'Lunas') {
            booking.status = 'Lunas';
        }

        let nextPaymentInfo = '';
        if (booking.paymentType === 'Cicil' && !isCompleted) {
            if (remainingInstallments === 3) {
                nextPaymentInfo = `Sisa: 3x cicilan @ ${formatRupiah(booking.installments)}`;
            } else if (remainingInstallments > 0) {
                nextPaymentInfo = `Sisa: ${remainingInstallments}x cicilan @ ${formatRupiah(booking.installments)}`;
            }
        } else if (isCompleted) {
            nextPaymentInfo = 'Pembayaran Lunas! Siap Berangkat.';
        }


        const card = document.createElement('div');
        card.className = 'trip-card';
        card.innerHTML = `
            <div>
                <span class="status ${isCompleted ? 'Lunas' : 'Cicilan-Berjalan'}">${isCompleted ? 'Lunas' : 'Cicilan Berjalan'}</span>
                <h5>${booking.tourName}</h5>
                <p><strong>Tanggal:</strong> ${new Date(booking.date).toLocaleDateString('id-ID')}</p>
                <p><strong>Peserta:</strong> ${booking.participants} Pax</p>
                <p><strong>Total:</strong> ${formatRupiah(booking.totalPrice)} (${booking.paymentType})</p>
                <hr>
                <p class="info-text"><strong>Dokumentasi:</strong> Termasuk Fotografer Profesional</p>
                ${booking.paymentType === 'Cicil' && !isCompleted ? 
                `<p class="next-payment-info">${nextPaymentInfo}</p>` : ''}
            </div>
            ${booking.paymentType === 'Cicil' && !isCompleted ? 
                `<button class="btn-book" onclick="payNextInstallment(${booking.bookingId})">Bayar Cicilan Berikutnya</button>` : 
                ''
            }
        `;
        tripsList.appendChild(card);
    });
}

window.payNextInstallment = function(bookingId) {
    let bookings = JSON.parse(localStorage.getItem('tapakKisahBookings')) || [];
    const bookingIndex = bookings.findIndex(b => b.bookingId === bookingId);

    if (bookingIndex !== -1) {
        const booking = bookings[bookingIndex];
        
        if (booking.paidInstallments >= 4) { 
            alert('Perjalanan ini sudah lunas!');
            return;
        }

        const nextPaymentAmount = booking.installments;

        alert(`Simulasi pembayaran cicilan ke-${booking.paidInstallments + 1} berhasil: ${formatRupiah(nextPaymentAmount)}.`);
        
        booking.paidInstallments += 1; 
        
        if (booking.paidInstallments === 4) {
            booking.status = 'Lunas';
            alert(`Selamat! Pemesanan ${booking.tourName} telah Lunas!`);
        }
        
        bookings[bookingIndex] = booking;
        localStorage.setItem('tapakKisahBookings', JSON.stringify(bookings));
        
        renderMyTrips(); 
    }
};