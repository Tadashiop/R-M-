/* =============================================
   RM CAFE — INTERACTIVE SCRIPTS
   Scroll animations · Navigation · Parallax
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ----- Element References ----- */
    const navbar       = document.getElementById('navbar');
    const navToggle    = document.getElementById('navToggle');
    const navLinks     = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const heroContent  = document.querySelector('[data-parallax]');
    const lightbox     = document.getElementById('lightbox');
    const lightboxImg  = document.getElementById('lightboxImg');
    const lightboxClose= document.getElementById('lightboxClose');
    const contactForm  = document.getElementById('contactForm');
    const statNumbers  = document.querySelectorAll('.stat-number');
    const revealEls    = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const galleryItems = document.querySelectorAll('.gallery-item');

    /* =============================================
       NAVIGATION — Scroll state & active link
       ============================================= */
    let lastScroll = 0;

    function handleNavScroll() {
        const scrollY = window.scrollY;

        // Add/remove scrolled class for navbar background
        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;

        // Update active link based on scroll position
        updateActiveLink();
    }

    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinkItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    /* =============================================
       MOBILE NAV TOGGLE
       ============================================= */
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('open');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile nav when clicking a link
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('open');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    /* =============================================
       PARALLAX EFFECT ON HERO CONTENT
       ============================================= */
    function handleParallax() {
        if (!heroContent || window.innerWidth < 768) return;
        const scrollY = window.scrollY;
        const rate = parseFloat(heroContent.dataset.parallax) || 0.3;
        heroContent.style.transform = `translateY(${scrollY * rate}px)`;
        heroContent.style.opacity = Math.max(1 - scrollY / 800, 0);
    }

    window.addEventListener('scroll', handleParallax, { passive: true });

    /* =============================================
       SCROLL REVEAL — Intersection Observer
       ============================================= */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay) || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(el => revealObserver.observe(el));

    /* =============================================
       ANIMATED COUNTER — Hero stats
       ============================================= */
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.count);
            const duration = 2000; // ms
            const startTime = performance.now();

            function tick(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out expo
                const eased = 1 - Math.pow(1 - progress, 4);
                const current = Math.round(target * eased);
                stat.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    stat.textContent = target;
                }
            }

            requestAnimationFrame(tick);
        });
    }

    /* =============================================
       GALLERY LIGHTBOX
       ============================================= */
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    /* =============================================
       CONTACT FORM — Validation & Feedback
       ============================================= */
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalHTML = submitBtn.innerHTML;

        // Show success animation
        submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
        submitBtn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
        submitBtn.disabled = true;

        // Reset after 3s
        setTimeout(() => {
            submitBtn.innerHTML = originalHTML;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            contactForm.reset();
        }, 3000);
    });

    /* =============================================
       SMOOTH SCROLL FOR ANCHOR LINKS
       ============================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* =============================================
       MAGNETIC BUTTON EFFECT — CTA buttons
       ============================================= */
    const magneticBtns = document.querySelectorAll('.btn-primary');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translateY(-3px) translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    /* =============================================
       TILT EFFECT ON MENU CARDS
       ============================================= */
    const menuCards = document.querySelectorAll('.menu-card');

    menuCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const tiltX = (y - 0.5) * 8;
            const tiltY = (x - 0.5) * -8;
            card.style.transform = `translateY(-10px) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* =============================================
       CURSOR GLOW TRAIL (Desktop only)
       ============================================= */
    if (window.innerWidth > 768) {
        const cursorGlow = document.createElement('div');
        cursorGlow.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(147, 51, 234, 0.08) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(cursorGlow);

        let cursorX = 0, cursorY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
        });

        function updateGlow() {
            glowX += (cursorX - glowX) * 0.08;
            glowY += (cursorY - glowY) * 0.08;
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(updateGlow);
        }

        requestAnimationFrame(updateGlow);
    }

    /* =============================================
       INIT — Run on load
       ============================================= */
    handleNavScroll();
    handleParallax();
});
