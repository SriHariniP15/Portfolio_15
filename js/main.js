/* ==========================================================================
   Sriharini Peddagolla — Core Interactions
   Theme Toggle, Scroll Progress, Bento Filters, Canvas Particles, Typewriter
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initScrollProgress();
    initParticles();
    initTypewriter();
    initNavbarScroll();
    initMobileMenu();
    initScrollReveal();
    initProjectFilters();
    initSkillFilters();
    initLaunchDemoButtons();
    initCopyEmail();
    initContactForm();
    initActiveNavLinks();
});

/* ==========================================================================
   1. Light / Dark Theme Toggle
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const saved = localStorage.getItem('portfolio-theme');

    if (saved === 'light') {
        root.classList.remove('dark');
        root.classList.add('light');
    } else {
        root.classList.remove('light');
        root.classList.add('dark');
    }

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const isLight = root.classList.contains('light');
        root.classList.toggle('light', !isLight);
        root.classList.toggle('dark', isLight);
        localStorage.setItem('portfolio-theme', isLight ? 'dark' : 'light');
    });
}

/* ==========================================================================
   2. Top Scroll Progress Bar
   ========================================================================== */
function initScrollProgress() {
    const progressEl = document.getElementById('scroll-progress');
    if (!progressEl) return;

    const updateProgress = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        progressEl.style.transform = `scaleX(${progress})`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

/* ==========================================================================
   3. Canvas Particle Background Effect (Theme-Aware)
   ========================================================================== */
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    let particleCount = 55;
    const connectionDistance = 110;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particleCount = window.innerWidth < 768 ? 25 : 55;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = (Math.random() - 0.5) * 0.45;
            this.size = Math.random() * 1.8 + 0.8;
            this.alpha = Math.random() * 0.4 + 0.15;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw(isLight) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = isLight
                ? `rgba(2, 132, 199, ${this.alpha * 0.55})`
                : `rgba(56, 189, 248, ${this.alpha * 0.55})`;
            ctx.fill();
        }
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    createParticles();

    function animate() {
        const isLight = document.documentElement.classList.contains('light');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw(isLight);

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDistance) {
                    const alpha = (1 - dist / connectionDistance) * (isLight ? 0.06 : 0.08);
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = isLight
                        ? `rgba(99, 102, 241, ${alpha})`
                        : `rgba(129, 140, 248, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   4. Hero Subtitle Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const typewriter = document.getElementById('typewriter');
    if (!typewriter) return;

    const words = [
        "AI & Data Science Engineer.",
        "Full-Stack Web Developer.",
        "LLM & NLP Builder.",
        "Machine Learning Enthusiast.",
        "Salesforce Agentforce Specialist."
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typewriter.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 45;
        } else {
            typewriter.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1900;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }
    type();
}

/* ==========================================================================
   5. Navbar Scroll & Mobile Menu
   ========================================================================== */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
}

function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   6. Scroll Reveal Observer
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    if (revealElements.length === 0) return;

    const revealInView = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 1.05 && rect.bottom > 0) {
                el.classList.add('revealed');
            }
        });
    };

    // Reveal immediately on load (catches elements visible at page open / hash jump)
    revealInView();
    requestAnimationFrame(() => { requestAnimationFrame(revealInView); });

    // Also use IntersectionObserver for smooth scroll-triggered reveals
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0,
        rootMargin: '0px 0px 0px 0px'
    });

    revealElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealInView, 80));
}

/* ==========================================================================
   7. Project Bento Filters & Launch Demo Hooks
   ========================================================================== */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-bento-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const cat = card.getAttribute('data-category');
                const show = filter === 'all' || cat === filter;
                card.classList.toggle('hidden-card', !show);
            });
        });
    });
}

function initLaunchDemoButtons() {
    const launchBtns = document.querySelectorAll('[data-launch-demo]');
    const sandboxEl = document.getElementById('live-sandbox');
    if (!launchBtns.length) return;

    launchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetProject = btn.getAttribute('data-launch-demo');
            const targetTab = document.querySelector(`.sandbox-tab[data-project="${targetProject}"]`);
            if (targetTab) {
                targetTab.click();
            }
            if (sandboxEl) {
                sandboxEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ==========================================================================
   8. Skills Category Filters
   ========================================================================== */
function initSkillFilters() {
    const filterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillCards = document.querySelectorAll('.skills-card');
    if (!filterBtns.length || !skillCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-skill-filter');

            skillCards.forEach(card => {
                const groups = (card.getAttribute('data-skill-group') || '').split(' ');
                const show = filter === 'all' || groups.includes(filter);
                card.classList.toggle('hidden-card', !show);
            });
        });
    });
}

/* ==========================================================================
   9. Copy Email Action
   ========================================================================== */
function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
        const value = copyBtn.getAttribute('data-copy');
        if (!value) return;

        try {
            await navigator.clipboard.writeText(value);
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
            }, 1800);
        } catch {
            copyBtn.textContent = 'psriharini61@gmail.com';
        }
    });
}

/* ==========================================================================
   10. Contact Form Handler
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit');
    if (!contactForm || !formStatus || !submitBtn) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();

        if (!name || !email || !subject || !message) {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Please fill in all form inputs.';
            return;
        }

        submitBtn.disabled = true;
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        formStatus.className = 'form-status';
        formStatus.textContent = '';

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;

            formStatus.className = 'form-status success';
            formStatus.textContent = `Message sent! Thank you, ${name}. I'll get back to you shortly.`;
            contactForm.reset();

            setTimeout(() => {
                formStatus.style.opacity = '0';
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.style.opacity = '1';
                    formStatus.className = 'form-status';
                }, 400);
            }, 5000);
        }, 1000);
    });
}

/* ==========================================================================
   11. Synchronize Active Navigation Links
   ========================================================================== */
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    if (sections.length === 0 || navLinks.length === 0) return;

    const updateActive = () => {
        let currentSection = 'hero';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 160) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(updateActive, 60));
    updateActive();
}
