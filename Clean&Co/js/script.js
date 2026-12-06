/* ==========================================
   CLEAN&CO - JAVASCRIPT LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. THEME SWITCH (DARK / LIGHT MODE) ---
    const themeCheckbox = document.getElementById('themeCheckbox');
    const body = document.body;

    const savedTheme = localStorage.getItem('cleanco_theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    if (themeCheckbox) {
        themeCheckbox.checked = (savedTheme === 'light');
    }

    if (themeCheckbox) {
        themeCheckbox.addEventListener('change', () => {
            const newTheme = themeCheckbox.checked ? 'light' : 'dark';
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('cleanco_theme', newTheme);
        });
    }

    // --- 2. MOBILE NAVBAR HAMBURGER TOGGLE ---
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
            
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // --- 3. COUNTDOWN TIMER LOGIC ---
    const promoEndDate = new Date().getTime() + (5 * 24 * 60 * 60 * 1000);

    const countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = promoEndDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            const timerEl = document.getElementById('countdownTimer');
            if (timerEl) timerEl.innerHTML = '<span style="color:red; font-weight:600;">Promo Telah Berakhir</span>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.innerText = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.innerText = String(seconds).padStart(2, '0');
    }, 1000);

    // --- 4. VOUCHER CLAIM FORM (Kirim via WhatsApp dengan Validasi) ---
    const voucherForm = document.getElementById('voucherForm');
    const voucherMsg = document.getElementById('voucherMsg');

    if (voucherForm) {
        voucherForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('voucherName').value.trim();
            const phoneInput = document.getElementById('voucherPhone');
            const phoneValue = phoneInput.value.trim();

            // Validasi panjang nomor telepon saat tombol submit ditekan
            if (phoneValue.length < 10 || phoneValue.length > 15) {
                voucherMsg.style.color = '#ef4444'; // Warna merah untuk error
                voucherMsg.innerText = "Nomor WhatsApp tidak valid!";
                phoneInput.focus();
                return; // Hentikan proses jika tidak valid
            }

            if (name && phoneValue) {
                voucherMsg.style.color = 'var(--success)';
                voucherMsg.innerText = `Menghubungkan ke WhatsApp untuk mengirim klaim voucer...`;
                
                let waMessage = `Halo Clean%26Co, saya ingin menglaim Voucer Diskon 30% Layanan Pertama.%0A` +
                                `- Nama: ${name}%0A` +
                                `- No. WhatsApp: ${phoneValue}%0A%0AMohon verifikasi dan kirimkan kodenya. Terima kasih!`;
                
                setTimeout(() => {
                    window.open(`https://wa.me/6281234567890?text=${waMessage}`, '_blank');
                    voucherForm.reset();
                    voucherMsg.innerText = '';
                }, 1000);
            }
        });
    }


     // --- 5. INTERACTIVE PRICE CALCULATOR ---
    const sizeOptions = document.querySelectorAll('input[name="carSize"]');
    const serviceOptions = document.querySelectorAll('input[name="serviceType"]');
    const addonCheckboxes = document.querySelectorAll('input[name="addon"]');
    const sizeGroupContainer = document.querySelector('input[name="carSize"]').closest('.calc-group');

    const sumSizeLabel = document.getElementById('sumSizeLabel');
    const sumSizePrice = document.getElementById('sumSizePrice');
    const sumServiceLabel = document.getElementById('sumServiceLabel');
    const sumServicePrice = document.getElementById('sumServicePrice');
    const sumAddonRow = document.getElementById('sumAddonRow');
    const sumAddonLabel = document.getElementById('sumAddonLabel');
    const sumAddonPrice = document.getElementById('sumAddonPrice');
    const sumTotalPrice = document.getElementById('sumTotalPrice');
    const bookNowBtn = document.getElementById('bookNowBtn');

    function formatRupiah(number) {
        return 'Rp ' + number.toLocaleString('id-ID');
    }

    function calculateTotal() {
        let selectedService = document.querySelector('input[name="serviceType"]:checked');
        if (!selectedService) return;
        let servicePrice = parseInt(selectedService.getAttribute('data-price')) || 0;
        let serviceText = selectedService.closest('.option-card').querySelector('span').innerText;
        let isHomeClean = (selectedService.value === 'homeclean');

        let sizePrice = 0;
        let sizeText = '';

        // Sembunyikan atau abaikan ukuran kendaraan dan sesuaikan add-on yang relevan
        if (isHomeClean) {
            if (sizeGroupContainer) sizeGroupContainer.style.display = 'none';
            if (sumSizeLabel && sumSizeLabel.parentElement) {
                sumSizeLabel.parentElement.style.display = 'none';
            }

            // Jika pilih Home Clean, uncheck dan sembunyikan add-on khusus mobil
            addonCheckboxes.forEach(cb => {
                let parentLabel = cb.closest('.addon-checkbox');
                if (cb.value === '50000') { // Pembersihan Jamur Kaca (Khusus Mobil)
                    cb.checked = false;
                    if (parentLabel) parentLabel.style.display = 'none';
                } else {
                    if (parentLabel) parentLabel.style.display = 'flex';
                }
            });
        } else {
            if (sizeGroupContainer) sizeGroupContainer.style.display = 'block';
            if (sumSizeLabel && sumSizeLabel.parentElement) {
                sumSizeLabel.parentElement.style.display = 'flex';
            }

            // Jika pilih Layanan Mobil, tampilkan semua add-on, tapi uncheck add-on khusus rumah jika sebelumnya aktif
            addonCheckboxes.forEach(cb => {
                let parentLabel = cb.closest('.addon-checkbox');
                if (parentLabel) parentLabel.style.display = 'flex';
                if (cb.value === '100000') { // Cuci Sofa / Kasur Rumah (Khusus Rumah)
                    cb.checked = false; 
                }
            });

            let selectedSize = document.querySelector('input[name="carSize"]:checked');
            if (selectedSize) {
                sizePrice = parseInt(selectedSize.getAttribute('data-price')) || 0;
                sizeText = selectedSize.closest('.option-card').querySelector('span').innerText;
                sumSizeLabel.innerText = `Kendaraan (${sizeText})`;
                sumSizePrice.innerText = formatRupiah(sizePrice);
            }
        }

        let addonTotal = 0;
        let addonNames = [];
        addonCheckboxes.forEach(cb => {
            if (cb.checked && cb.closest('.addon-checkbox').style.display !== 'none') {
                addonTotal += parseInt(cb.value);
                addonNames.push(cb.getAttribute('data-name'));
            }
        });

        let grandTotal = sizePrice + servicePrice + addonTotal;

        if (sumServiceLabel) sumServiceLabel.innerText = `Layanan (${serviceText})`;
        if (sumServicePrice) sumServicePrice.innerText = formatRupiah(servicePrice);

        if (sumAddonRow && sumAddonLabel && sumAddonPrice) {
            if (addonNames.length > 0) {
                sumAddonRow.style.display = 'flex';
                sumAddonLabel.innerText = `Add-ons: ${addonNames.join(', ')}`;
                sumAddonPrice.innerText = formatRupiah(addonTotal);
            } else {
                sumAddonRow.style.display = 'none';
            }
        }

        if (sumTotalPrice) sumTotalPrice.innerText = formatRupiah(grandTotal);

        document.querySelectorAll('#sizeOptions .option-card').forEach(card => {
            if (card.querySelector('input').checked) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        document.querySelectorAll('#serviceOptions .option-card').forEach(card => {
            if (card.querySelector('input').checked) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    }

    sizeOptions.forEach(input => input.addEventListener('change', calculateTotal));
    serviceOptions.forEach(input => input.addEventListener('change', calculateTotal));
    addonCheckboxes.forEach(input => input.addEventListener('change', calculateTotal));

    calculateTotal();


    // WhatsApp Booking Integration (Clean&Co)
    if (bookNowBtn) {
        bookNowBtn.addEventListener('click', () => {
            let selectedService = document.querySelector('input[name="serviceType"]:checked').closest('.option-card').querySelector('span').innerText;
            let isHomeClean = (document.querySelector('input[name="serviceType"]:checked').value === 'homeclean');
            
            let detailsText = '';
            if (!isHomeClean) {
                let selectedSize = document.querySelector('input[name="carSize"]:checked').closest('.option-card').querySelector('span').innerText;
                detailsText += `- Ukuran Kendaraan: ${selectedSize}%0A`;
            }
            detailsText += `- Jenis Layanan: ${selectedService}%0A`;

            let addonNames = [];
            addonCheckboxes.forEach(cb => {
                if (cb.checked) addonNames.push(cb.getAttribute('data-name'));
            });

            if (addonNames.length > 0) {
                detailsText += `- Add-ons: ${addonNames.join(', ')}%0A`;
            }

            let total = sumTotalPrice ? sumTotalPrice.innerText : 'Rp 0';

            let msg = `Halo Clean%26Co, saya ingin memesan layanan:%0A` +
                      detailsText +
                      `- Total Estimasi: ${total}%0A%0AMohon konfirmasi jadwal pengerjaan. Terima kasih!`;

            window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
        });
    }
});
