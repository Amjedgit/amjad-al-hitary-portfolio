// ===== DOM Elements =====
const homeLink = document.getElementById('home-link');
const mobileMenuButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIcon = mobileMenuButton.querySelector('i');
const navbar = document.querySelector('nav');

// ===== Home Link =====
homeLink.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Mobile Menu =====
mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const isMenuOpen = !mobileMenu.classList.contains('hidden');
    mobileMenuIcon.classList.toggle('fa-bars', !isMenuOpen);
    mobileMenuIcon.classList.toggle('fa-xmark', isMenuOpen);
});

mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuIcon.classList.remove('fa-xmark');
        mobileMenuIcon.classList.add('fa-bars');
    });
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    const hasScrolled = window.scrollY > 20;
    navbar.classList.toggle('shadow-md', hasScrolled);
    navbar.classList.toggle('glass-nav', !hasScrolled);
    navbar.classList.toggle('bg-white/95', hasScrolled);
});

// ===== Project Store Links =====
document.querySelectorAll('.project-store-link').forEach((link) => {
    const url = (link.dataset.url || '').trim();
    if (!url) {
        link.classList.add('hidden');
        return;
    }
    link.href = url;
    link.classList.remove('hidden');
});

// ===== Download CV (safe — button may be commented out) =====
const cvButton = document.getElementById('download-cv');
if (cvButton) {
    cvButton.addEventListener('click', () => {
        alert('In a real environment, this would download amjad_alhitary_cv.pdf');
    });
}

// ===== Scroll Progress Bar =====
const scrollProgress = document.getElementById('scroll-progress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';
    });
}

// ===== Section Scroll Reveal (Intersection Observer) =====
const revealSections = document.querySelectorAll('#about, #skills, #projects');
if (revealSections.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealSections.forEach((el) => revealObserver.observe(el));
}

// ===== Stat Counter Animation =====
const statCounters = document.querySelectorAll('.stat-counter');
if (statCounters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target, 10);
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    statCounters.forEach((el) => counterObserver.observe(el));
}

function animateCounter(element, target) {
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.round(eased * target);
        element.textContent = current + '+';

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.classList.add('done');
        }
    }

    requestAnimationFrame(update);
}

// ===== Active Nav Highlighting =====
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('nav a[href="#about"], nav a[href="#skills"], nav a[href="#projects"]');

window.addEventListener('scroll', () => {
    let currentSection = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('nav-active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('nav-active');
        }
    });
});

// ===== Project Filters =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

// Keywords that identify AI/Backend projects (matched against tag badge text)
const aiKeywords = ['AI Agents', 'Python', 'AI Assistant', 'Cyber Security', 'Code Analysis', 'System Design'];

function getCardCategory(card) {
    const tags = card.querySelectorAll('span');
    for (const tag of tags) {
        const text = tag.textContent.trim();
        if (aiKeywords.includes(text)) {
            return 'ai';
        }
    }
    return 'mobile';
}

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        projectCards.forEach((card) => {
            const category = getCardCategory(card);

            if (filter === 'all' || category === filter) {
                card.classList.remove('filter-hidden');
                card.classList.add('filter-show');
            } else {
                card.classList.add('filter-hidden');
                card.classList.remove('filter-show');
            }
        });
    });
});
