// ================= MOBILE MENU TOGGLE =================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

// Toggle mobile menu on click
if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenuToggle.contains(e.target) && !navLinks.contains(e.target)) {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// ================= SMOOTH SCROLL =================
// Smooth scroll untuk anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Jangan prevent default jika href hanya "#"
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================= SCROLL ANIMATION =================
// Intersection Observer untuk animasi saat scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elemen yang memiliki class untuk animasi
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.timeline-item, .contact-info, .contact-form, .peta-dual img'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// ================= FORM SUBMISSION (untuk halaman kontak) =================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ambil data form
        const formData = {
            nama: document.getElementById('nama').value,
            email: document.getElementById('email').value,
            pesan: document.getElementById('pesan').value
        };
        
        // Tampilkan alert sukses
        alert('Terima kasih! Pesan Anda telah terkirim.\n\nNama: ' + formData.nama + '\nEmail: ' + formData.email);
        
        // Reset form
        contactForm.reset();
        
        // Anda bisa menambahkan kode untuk mengirim data ke server di sini
        // Contoh: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
    });
}

// ================= ACTIVE NAVIGATION HIGHLIGHT =================
// Highlight menu aktif berdasarkan halaman saat ini
const currentLocation = window.location.pathname;
const menuItems = document.querySelectorAll('.nav-links a');

menuItems.forEach(item => {
    const href = item.getAttribute('href');
    if (currentLocation.includes(href) || 
        (currentLocation.endsWith('/') && href === 'index.html')) {
        item.classList.add('active');
    }
});

// ================= PRELOADER (Optional) =================
// Uncomment jika ingin menambahkan preloader
/*
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});
*/

// ================= SCROLL TO TOP BUTTON (Optional) =================
// Uncomment jika ingin menambahkan tombol scroll to top
/*
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: #667eea;
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
*/

// ================= UTILITY FUNCTIONS =================
// Debounce function untuk optimasi performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function untuk optimasi performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ================= CONSOLE MESSAGE =================
console.log('%c🗺️ WebGIS Profil Kecamatan', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cAnalisis Spasial Balita Stunting 2022-2023', 'color: #764ba2; font-size: 14px;');
console.log('%c© 2025 All Rights Reserved', 'color: #999; font-size: 12px;');