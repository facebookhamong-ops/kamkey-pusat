/* =============================================
   KAMPUS - KAMKEY PUSAT | Premium Presentation JS
   ============================================= */

'use strict';

// =============================================
// 1. LOADING SCREEN
// =============================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            // Initialize AOS after loading screen
            initAOS();
            // Start counter animations
            initCounters();
            // Start progress bar animations
            initProgressBars();
        }, 1200);
    }
});

// =============================================
// 2. AOS ANIMATION INIT
// =============================================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
            delay: 100,
            disable: 'mobile'
        });
    }
}

// =============================================
// 3. DARK MODE TOGGLE
// =============================================
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;
const moonIcon = '<i class="fas fa-moon"></i>';
const sunIcon = '<i class="fas fa-sun"></i>';

// Check saved theme
const savedTheme = localStorage.getItem('kampus-theme');
if (savedTheme) {
    htmlElement.setAttribute('data-bs-theme', savedTheme);
    updateDarkModeIcon(savedTheme === 'dark');
}

darkModeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('kampus-theme', newTheme);
    updateDarkModeIcon(newTheme === 'dark');
    
    // Refresh AOS
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});

function updateDarkModeIcon(isDark) {
    darkModeToggle.innerHTML = isDark ? sunIcon : moonIcon;
}

// =============================================
// 4. NAVBAR SCROLL EFFECT
// =============================================
const navbar = document.getElementById('mainNavbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add/remove scrolled class
    if (currentScroll > 80) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
    
    lastScroll = currentScroll;
    
    // Update active nav link
    updateActiveNavLink();
});

// =============================================
// 5. ACTIVE NAV LINK (Scroll Spy)
// =============================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current)) {
            link.classList.add('active');
        }
    });
}

// =============================================
// 6. SMOOTH SCROLL FOR ANCHOR LINKS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile navbar if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
            
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// =============================================
// 7. COUNTER ANIMATION
// =============================================
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    if (counters.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;
    
    const timer = setInterval(() => {
        step++;
        current += increment;
        
        if (step >= steps) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.round(current));
        }
    }, duration / steps);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'Jt';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'Rb';
    }
    return num.toLocaleString('id-ID');
}

// =============================================
// 8. PROGRESS BAR ANIMATION
// =============================================
function initProgressBars() {
    const progressBars = document.querySelectorAll('.anggaran-progress .progress-bar');
    
    if (progressBars.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 300);
                
                observer.unobserve(bar);
            }
        });
    }, observerOptions);
    
    progressBars.forEach(bar => observer.observe(bar));
}

// =============================================
// 9. BACK TO TOP BUTTON
// =============================================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =============================================
// 10. FORM SUBMISSION HANDLER
// =============================================
const ideForm = document.getElementById('ideForm');
const formMessage = document.getElementById('formMessage');

if (ideForm) {
    ideForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const nama = document.getElementById('nama').value.trim();
        const ide = document.getElementById('ide').value.trim();
        const komentar = document.getElementById('komentar').value.trim();
        
        // Simple validation
        if (!nama || !ide || !komentar) {
            showFormMessage('Silakan lengkapi semua field terlebih dahulu.', 'danger');
            return;
        }
        
        // Show success message
        showFormMessage(`Terima kasih ${nama}! Ide kegiatan "${ide}" telah kami terima. Kami akan membahasnya dalam rapat berikutnya.`, 'success');
        
        // Reset form
        ideForm.reset();
        
        // Optional: Log to console (replace with API call later)
        console.log('Form submitted:', { nama, ide, komentar });
    });
}

function showFormMessage(message, type) {
    formMessage.className = `alert alert-${type} mt-4 text-center fade show`;
    formMessage.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>${message}`;
    formMessage.classList.remove('d-none');
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        formMessage.classList.add('fade');
        setTimeout(() => {
            formMessage.classList.add('d-none');
            formMessage.classList.remove('fade');
        }, 500);
    }, 5000);
}

// =============================================
// 11. PARALLAX EFFECT ON HERO (Optional)
// =============================================
window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const scrollPosition = window.scrollY;
        const heroContent = heroSection.querySelector('.hero-content');
        if (heroContent && scrollPosition < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrollPosition * 0.15}px)`;
            heroContent.style.opacity = 1 - (scrollPosition / window.innerHeight) * 0.5;
        }
    }
});

// =============================================
// 12. GALERI LIGHTBOX EFFECT (Simple)
// =============================================
document.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', function() {
        const img = this.querySelector('img');
        const title = this.querySelector('.gallery-overlay span');
        
        if (img && title) {
            // Create lightbox element
            const lightbox = document.createElement('div');
            lightbox.className = 'gallery-lightbox';
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 99999;
                cursor: pointer;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            lightbox.innerHTML = `
                <div style="text-align: center; max-width: 90%; max-height: 90%;">
                    <img src="${img.src}" alt="${title.textContent}" style="max-width: 100%; max-height: 80vh; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
                    <p style="color: #f0b90b; margin-top: 15px; font-weight: 600;">${title.textContent}</p>
                    <small style="color: rgba(255,255,255,0.5);">Klik di mana saja untuk menutup</small>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            
            // Fade in
            setTimeout(() => { lightbox.style.opacity = '1'; }, 10);
            
            // Close on click
            lightbox.addEventListener('click', () => {
                lightbox.style.opacity = '0';
                setTimeout(() => { lightbox.remove(); }, 300);
            });
            
            // Close on Escape
            document.addEventListener('keydown', function closeOnEscape(e) {
                if (e.key === 'Escape') {
                    lightbox.style.opacity = '0';
                    setTimeout(() => { lightbox.remove(); }, 300);
                    document.removeEventListener('keydown', closeOnEscape);
                }
            });
        }
    });
});

// =============================================
// 13. CONSOLE WELCOME MESSAGE
// =============================================
console.log('%c KAMPUS - KAMKEY PUSAT ', 'background: #0a1f44; color: #f0b90b; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c "Bersatu dalam Kebersamaan, Berkarya untuk Masyarakat." ', 'color: #f7931e; font-size: 14px; font-style: italic; padding: 5px 10px;');

