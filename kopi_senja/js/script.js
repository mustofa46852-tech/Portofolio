/* ==========================================
   KOPI SENJA - Main JavaScript Logic
   ================================---------- */

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        // Toggle menu dropdown/hamburger saat tombol diklik
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Ubah ikon hamburger menjadi tanda silang (close) dan sebaliknya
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

        // Tutup menu secara otomatis saat salah satu link navigasi diklik (khusus mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
});
