/* =========================================================
       PAGE LOADER
    ========================================================= */
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('page-loader').classList.add('hidden');
        }, 1900);
    });

    /* =========================================================
       CUSTOM CURSOR
    ========================================================= */
    const cursor     = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX; mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top  = mouseY + 'px';
    });

    // Smooth ring follow
    (function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top  = ringY + 'px';
        requestAnimationFrame(animateRing);
    })();

    document.querySelectorAll('a, button, .portfolio-item, .skill-item, .filter-btn').forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.classList.add('active'); cursorRing.classList.add('active'); });
        el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); cursorRing.classList.remove('active'); });
    });

    /* =========================================================
       PROGRESS BAR
    ========================================================= */
    const progressBar = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
        const scrollTop  = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        progressBar.style.width = (scrollTop / scrollHeight * 100) + '%';
    });

    /* =========================================================
       BACK TO TOP
    ========================================================= */
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) backToTop.classList.add('visible');
        else backToTop.classList.remove('visible');
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* =========================================================
       NAVBAR — scroll & active link
    ========================================================= */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // shrink nav
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        // active link
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active-link');
        });
    });

    /* =========================================================
       SMOOTH SCROLL
    ========================================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        });
    });

    /* =========================================================
       TYPEWRITER
    ========================================================= */
    const phrases = [
        'Multimedia Arts Student',
        'Video Producer',
        'Graphic Designer',
        'Photographer',
        'Motion Graphics Artist'
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;
    const twEl = document.getElementById('typewriter-el');

    function typeLoop() {
        const phrase = phrases[phraseIdx];
        if (!deleting) {
            twEl.textContent = phrase.slice(0, ++charIdx);
            if (charIdx === phrase.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
        } else {
            twEl.textContent = phrase.slice(0, --charIdx);
            if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
        }
        setTimeout(typeLoop, deleting ? 60 : 90);
    }
    setTimeout(typeLoop, 500);

    /* =========================================================
       FLOATING SHAPES (Hero)
    ========================================================= */
    const shapesContainer = document.getElementById('floating-shapes');
    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        shape.classList.add('shape');
        const size = Math.random() * 80 + 20;
        shape.style.cssText = `
            width:${size}px; height:${size}px;
            left:${Math.random()*100}%;
            top:${Math.random()*100}%;
            animation-duration:${Math.random()*15+10}s;
            animation-delay:${Math.random()*5}s;
        `;
        shapesContainer.appendChild(shape);
    }

    /* =========================================================
       PARTICLE CANVAS
    ========================================================= */
    const canvas = document.getElementById('particles-canvas');
    const ctx    = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width  = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const PARTICLE_COUNT = 60;

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x  = Math.random() * canvas.width;
            this.y  = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.r  = Math.random() * 3 + 1;
            this.alpha = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width ||
                this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
            ctx.fill();
        }
    }
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255,255,255,${0.15 * (1 - dist/120)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* =========================================================
       PARALLAX — hero content & shapes
    ========================================================= */
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        // Hero image parallax
        const heroImg = document.querySelector('.hero-profile-img');
        if (heroImg) heroImg.style.transform = `rotate(-5deg) translateY(${scrollY * 0.1}px)`;
        // Hero text parallax
        const heroTexts = document.querySelectorAll('.hero-content');
        heroTexts.forEach(el => {
            el.style.transform = `translateY(${scrollY * 0.06}px)`;
        });
        // Floating shapes parallax
        document.querySelectorAll('.shape').forEach((s, i) => {
            s.style.transform = `translateY(${scrollY * (0.05 + i * 0.008)}px)`;
        });
    });

    /* =========================================================
       SCROLL REVEAL
    ========================================================= */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // stagger delay based on sibling index
                const siblings = [...entry.target.parentElement.children];
                const idx = siblings.indexOf(entry.target);
                entry.target.style.transitionDelay = (idx * 0.08) + 's';
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

    /* =========================================================
       ANIMATED COUNTERS
    ========================================================= */
    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el     = entry.target;
                const target = parseInt(el.dataset.target);
                let current  = 0;
                const step   = Math.ceil(target / 40);
                const timer  = setInterval(() => {
                    current += step;
                    if (current >= target) { el.textContent = target; clearInterval(timer); }
                    else el.textContent = current;
                }, 40);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counting').forEach(el => counterObserver.observe(el));

    /* =========================================================
       3D TILT CARDS
    ========================================================= */
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect   = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width  / 2;
            const y = e.clientY - rect.top  - rect.height / 2;
            const rotX = -(y / rect.height) * 12;
            const rotY =  (x / rect.width)  * 12;
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
            card.style.transition = 'transform 0.5s ease';
        });
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease';
        });
    });

    /* =========================================================
       RIPPLE EFFECT on portfolio items
    ========================================================= */
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.addEventListener('click', e => {
            const rect   = item.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const size = Math.max(rect.width, rect.height);
            ripple.style.cssText = `
                width:${size}px; height:${size}px;
                left:${e.clientX - rect.left - size/2}px;
                top:${e.clientY - rect.top  - size/2}px;
            `;
            item.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    /* =========================================================
       PORTFOLIO FILTER (with animation)
    ========================================================= */
    const filterBtns    = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach((item, i) => {
                const match = filter === 'all' || item.getAttribute('data-category') === filter;
                if (match) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.85) translateY(20px)';
                    setTimeout(() => {
                        item.style.transition = 'all 0.5s cubic-bezier(0.23,1,0.32,1)';
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    }, i * 60);
                } else {
                    item.style.transition = 'all 0.3s ease';
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.85)';
                    setTimeout(() => { item.style.display = 'none'; }, 310);
                }
            });
        });
    });

    /* =========================================================
       IMAGE UPLOAD — hero
    ========================================================= */
    document.getElementById('heroImage').addEventListener('click', function() {
        const input = document.createElement('input');
        input.type = 'file'; input.accept = 'image/*';
        input.onchange = e => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = ev => { this.src = ev.target.result; };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    });

    /* =========================================================
       CONTACT FORM
    ========================================================= */
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.btn-submit span');
        btn.textContent = 'Sending...';
        setTimeout(() => {
            btn.textContent = '✓ Message Sent!';
            this.reset();
            setTimeout(() => { btn.textContent = 'Send Message'; }, 3000);
        }, 1200);
    });

    /* =========================================================
       SECTION HIGHLIGHT GLOW on enter (subtle hero color)
    ========================================================= */
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'box-shadow 0.8s ease';
            }
        });
    }, { threshold: 0.2 });
    document.querySelectorAll('section').forEach(sec => sectionObserver.observe(sec));

    /* =========================================================
       PARALLAX BACKGROUND — MULTI-LAYER SCROLL
       Each layer moves at a different speed, creating clear
       depth as you scroll down.
    ========================================================= */
    const pxL1    = document.getElementById('px-layer1');
    const pxL2    = document.getElementById('px-layer2');
    const pxGrid  = document.getElementById('px-grid');
    const pxOrb1  = document.getElementById('px-orb1');
    const pxOrb2  = document.getElementById('px-orb2');
    const pxOrb3  = document.getElementById('px-orb3');
    const pxOrb4  = document.getElementById('px-orb4');
    const pxOrb5  = document.getElementById('px-orb5');
    const pxGeo1  = document.getElementById('px-geo1');
    const pxGeo2  = document.getElementById('px-geo2');
    const pxGeo3  = document.getElementById('px-geo3');
    const pxGeo4  = document.getElementById('px-geo4');
    const pxGeo5  = document.getElementById('px-geo5');
    const pxBg    = document.getElementById('parallax-bg');

    let pxTicking = false;

    function updateParallax() {
        const sy = window.scrollY;

        if (pxL1)   pxL1.style.transform   = `translateY(${sy * 0.15}px)`;
        if (pxL2)   pxL2.style.transform   = `translateY(${sy * 0.25}px)`;
        if (pxGrid) pxGrid.style.transform  = `translateY(${sy * 0.20}px)`;

        if (pxOrb1) pxOrb1.style.transform = `translateY(${sy * 0.30}px)`;
        if (pxOrb2) pxOrb2.style.transform = `translateY(${sy * -0.25}px)`;
        if (pxOrb3) pxOrb3.style.transform = `translateY(${sy * 0.18}px)`;
        if (pxOrb4) pxOrb4.style.transform = `translateY(${sy * -0.35}px)`;
        if (pxOrb5) pxOrb5.style.transform = `translateY(${sy * 0.22}px)`;

        if (pxGeo1) pxGeo1.style.transform = `translateY(${sy * 0.28}px) rotate(${sy * 0.03}deg)`;
        if (pxGeo2) pxGeo2.style.transform = `translateY(${sy * -0.40}px) rotate(${-sy * 0.05}deg)`;
        if (pxGeo3) pxGeo3.style.transform = `translateY(${sy * 0.45}px) rotate(${sy * 0.04}deg)`;
        if (pxGeo4) pxGeo4.style.transform = `translateY(${sy * -0.50}px) rotate(${-sy * 0.06}deg)`;
        if (pxGeo5) pxGeo5.style.transform = `translateY(${sy * 0.38}px) rotate(${sy * 0.05}deg)`;

        pxTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!pxTicking) {
            requestAnimationFrame(updateParallax);
            pxTicking = true;
        }
    });

    /* =========================================================
       PARALLAX BACKGROUND — COLOR THEME PER SECTION
       As you scroll into each section the background smoothly
       morphs to a matching color palette.
    ========================================================= */

    // Orb colors per section theme
    const sectionThemes = {
        home: {
            orb1: 'radial-gradient(circle, rgba(46,204,113,0.28) 0%, transparent 70%)',
            orb2: 'radial-gradient(circle, rgba(243,156,18,0.24) 0%, transparent 70%)',
            orb3: 'radial-gradient(circle, rgba(41,128,185,0.22) 0%, transparent 70%)',
            orb4: 'radial-gradient(circle, rgba(142,68,173,0.26) 0%, transparent 70%)',
            orb5: 'radial-gradient(circle, rgba(46,204,113,0.18) 0%, transparent 70%)',
            geo:  'rgba(46,204,113,',
            grid: 'rgba(46,204,113,0.04)',
        },
        about: {
            orb1: 'radial-gradient(circle, rgba(243,156,18,0.30) 0%, transparent 70%)',
            orb2: 'radial-gradient(circle, rgba(46,204,113,0.22) 0%, transparent 70%)',
            orb3: 'radial-gradient(circle, rgba(211,84,0,0.20) 0%, transparent 70%)',
            orb4: 'radial-gradient(circle, rgba(39,174,96,0.24) 0%, transparent 70%)',
            orb5: 'radial-gradient(circle, rgba(230,126,34,0.18) 0%, transparent 70%)',
            geo:  'rgba(243,156,18,',
            grid: 'rgba(243,156,18,0.04)',
        },
        skills: {
            orb1: 'radial-gradient(circle, rgba(52,152,219,0.30) 0%, transparent 70%)',
            orb2: 'radial-gradient(circle, rgba(26,188,156,0.26) 0%, transparent 70%)',
            orb3: 'radial-gradient(circle, rgba(41,128,185,0.28) 0%, transparent 70%)',
            orb4: 'radial-gradient(circle, rgba(0,210,255,0.20) 0%, transparent 70%)',
            orb5: 'radial-gradient(circle, rgba(22,160,133,0.22) 0%, transparent 70%)',
            geo:  'rgba(52,152,219,',
            grid: 'rgba(52,152,219,0.05)',
        },
        portfolio: {
            orb1: 'radial-gradient(circle, rgba(155,89,182,0.30) 0%, transparent 70%)',
            orb2: 'radial-gradient(circle, rgba(243,156,18,0.24) 0%, transparent 70%)',
            orb3: 'radial-gradient(circle, rgba(142,68,173,0.28) 0%, transparent 70%)',
            orb4: 'radial-gradient(circle, rgba(192,57,43,0.22) 0%, transparent 70%)',
            orb5: 'radial-gradient(circle, rgba(125,60,152,0.20) 0%, transparent 70%)',
            geo:  'rgba(155,89,182,',
            grid: 'rgba(155,89,182,0.05)',
        },
        contact: {
            orb1: 'radial-gradient(circle, rgba(46,204,113,0.32) 0%, transparent 70%)',
            orb2: 'radial-gradient(circle, rgba(241,196,15,0.26) 0%, transparent 70%)',
            orb3: 'radial-gradient(circle, rgba(39,174,96,0.24) 0%, transparent 70%)',
            orb4: 'radial-gradient(circle, rgba(243,156,18,0.28) 0%, transparent 70%)',
            orb5: 'radial-gradient(circle, rgba(46,204,113,0.20) 0%, transparent 70%)',
            geo:  'rgba(46,204,113,',
            grid: 'rgba(46,204,113,0.05)',
        },
    };

    let currentTheme = '';

    function applyTheme(sectionId) {
        if (currentTheme === sectionId || !sectionThemes[sectionId] || !pxBg) return;
        currentTheme = sectionId;

        const t = sectionThemes[sectionId];

        // Swap background gradient class
        pxBg.className = `theme-${sectionId}`;

        // Morph orb colors
        if (pxOrb1) pxOrb1.style.background = t.orb1;
        if (pxOrb2) pxOrb2.style.background = t.orb2;
        if (pxOrb3) pxOrb3.style.background = t.orb3;
        if (pxOrb4) pxOrb4.style.background = t.orb4;
        if (pxOrb5) pxOrb5.style.background = t.orb5;

        // Morph geo border colors
        const opacity = ['0.22','0.20','0.20','0.17','0.20'];
        [pxGeo1, pxGeo2, pxGeo3, pxGeo4, pxGeo5].forEach((el, i) => {
            if (el) el.style.borderColor = `${t.geo}${opacity[i]})`;
        });

        // Morph grid color
        if (pxGrid) {
            pxGrid.style.backgroundImage =
                `linear-gradient(${t.grid} 1px, transparent 1px),
                 linear-gradient(90deg, ${t.grid} 1px, transparent 1px)`;
        }
    }

    // Watch each section — change theme as it enters the viewport
    const themeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                applyTheme(entry.target.id);
            }
        });
    }, { threshold: 0.25 });

    ['home', 'about', 'skills', 'portfolio', 'contact'].forEach(id => {
        const el = document.getElementById(id);
        if (el) themeObserver.observe(el);
    });

    // Set initial theme on load
    applyTheme('home');


    /* =========================================================
       PORTFOLIO SECTION — FLOATING ICONS PARALLAX
    ========================================================= */
    const portfolioFloatLayer = document.getElementById('portfolio-float-layer');

    const floatIcons = [
        'bi-camera-video-fill', 'bi-palette-fill',    'bi-camera-fill',
        'bi-film',              'bi-brush-fill',       'bi-grid-3x3-gap-fill',
        'bi-stars',             'bi-play-circle-fill', 'bi-image-fill',
        'bi-vinyl-fill',        'bi-code-slash',       'bi-pencil-fill',
        'bi-easel-fill',        'bi-camera2',          'bi-badge-cc-fill'
    ];

    // Two alternating colors matching the site palette
    const iconColors = ['rgba(46,204,113,0.22)', 'rgba(243,156,18,0.20)', 'rgba(41,128,185,0.18)'];

    if (portfolioFloatLayer) {
        for (let i = 0; i < 24; i++) {
            const icon  = document.createElement('i');
            const pick  = floatIcons[Math.floor(Math.random() * floatIcons.length)];
            const color = iconColors[Math.floor(Math.random() * iconColors.length)];
            icon.className = `bi ${pick} portfolio-float-icon`;

            const size  = (Math.random() * 1.2 + 0.7).toFixed(2);   // 0.7 – 1.9rem
            const left  = (Math.random() * 94 + 2).toFixed(1);       // 2% – 96%
            const top   = (Math.random() * 80 + 10).toFixed(1);      // start anywhere in section
            const dur   = (Math.random() * 16 + 10).toFixed(1);      // 10 – 26s
            const delay = -(Math.random() * 20).toFixed(1);          // negative = already in motion

            icon.style.cssText = `
                left: ${left}%;
                top: ${top}%;
                font-size: ${size}rem;
                color: ${color};
                animation-duration: ${dur}s;
                animation-delay: ${delay}s;
            `;
            portfolioFloatLayer.appendChild(icon);
        }
    }

    /* =========================================================
       PORTFOLIO SECTION — RING SCROLL PARALLAX
    ========================================================= */
    const pRing1 = document.getElementById('p-ring1');
    const pRing2 = document.getElementById('p-ring2');
    const pRing3 = document.getElementById('p-ring3');
    const pRing4 = document.getElementById('p-ring4');
    const portfolioSection = document.getElementById('portfolio');

    window.addEventListener('scroll', () => {
        if (!portfolioSection) return;
        const rect = portfolioSection.getBoundingClientRect();
        if (rect.top > window.innerHeight || rect.bottom < 0) return;

        const progress = Math.max(0, -rect.top / portfolioSection.offsetHeight);

        if (pRing1) pRing1.style.transform = `translateY(${progress * -80}px) rotate(${progress * 45}deg)`;
        if (pRing2) pRing2.style.transform = `translateY(${progress * -50}px) rotate(${progress * -60}deg)`;
        if (pRing3) pRing3.style.transform = `translateY(${progress * -70}px) rotate(${progress * 55}deg)`;
        if (pRing4) pRing4.style.transform = `translateY(${progress * -40}px) rotate(${progress * -40}deg)`;
    });

    /* =========================================================
       ABOUT / SKILLS / PORTFOLIO SECTION PARALLAX
       Each section has its own parallax layers that move at
       different speeds relative to the section's scroll progress,
       creating clear depth inside each section.
    ========================================================= */

    // Helper: given a section el, return 0→1 scroll progress as it
    // travels through the viewport (0 = just entered, 1 = just exited)
    function sectionProgress(el) {
        const rect   = el.getBoundingClientRect();
        const total  = window.innerHeight + el.offsetHeight;
        const passed = window.innerHeight - rect.top;
        return Math.min(1, Math.max(0, passed / total));
    }

    const aboutSection  = document.getElementById('about');
    const skillsSection = document.getElementById('skills');

    // — About section layer refs —
    const aB1  = document.querySelector('#about-px .apx-b1');
    const aB2  = document.querySelector('#about-px .apx-b2');
    const aB3  = document.querySelector('#about-px .apx-b3');
    const aR1  = document.querySelector('#about-px .apx-r1');
    const aR2  = document.querySelector('#about-px .apx-r2');
    const aDots = document.querySelectorAll('#about-px .apx-dot');
    const aStr = document.querySelector('#about-px .apx-stripes');

    // — Skills section layer refs —
    const sB1   = document.querySelector('#skills-px .spx-b1');
    const sB2   = document.querySelector('#skills-px .spx-b2');
    const sGrid = document.querySelector('#skills-px .spx-grid');
    const sH1   = document.querySelector('#skills-px .spx-h1');
    const sH2   = document.querySelector('#skills-px .spx-h2');
    const sH3   = document.querySelector('#skills-px .spx-h3');
    const sDots = document.querySelectorAll('#skills-px .apx-dot');

    function updateSectionParallax() {
        // ─── About ────────────────────────────────────────────
        if (aboutSection) {
            const p = sectionProgress(aboutSection);
            // blobs move in opposite directions (creates depth spread)
            if (aB1)  aB1.style.transform  = `translate3d(${p * 40}px,  ${p * -80}px, 0)`;
            if (aB2)  aB2.style.transform  = `translate3d(${p * -50}px, ${p *  60}px, 0)`;
            if (aB3)  aB3.style.transform  = `translate3d(${p *  25}px, ${p * -50}px, 0)`;
            // rings drift slowly + spin
            if (aR1)  aR1.style.transform  = `translateY(${p * -100}px) rotate(${p * 40}deg)`;
            if (aR2)  aR2.style.transform  = `translateY(${p *  70}px)  rotate(${p * -55}deg)`;
            // stripe overlay shifts diagonally
            if (aStr) aStr.style.transform = `translateX(${p * 60}px)`;
            // dots float upward at different speeds
            aDots.forEach((d, i) => {
                d.style.transform = `translateY(${p * -(40 + i * 18)}px)`;
            });
        }

        // ─── Skills ───────────────────────────────────────────
        if (skillsSection) {
            const p = sectionProgress(skillsSection);
            if (sB1)   sB1.style.transform   = `translate3d(${p * -60}px, ${p * 90}px, 0)`;
            if (sB2)   sB2.style.transform   = `translate3d(${p *  50}px, ${p * -70}px, 0)`;
            // grid scrolls upward slower than page (parallax illusion)
            if (sGrid) sGrid.style.transform  = `translateY(${p * -60}px)`;
            // hex shapes spin and drift
            if (sH1)   sH1.style.transform   = `translateY(${p * -90}px)  rotate(${p * 30}deg)`;
            if (sH2)   sH2.style.transform   = `translateY(${p *  60}px)  rotate(${p * -45}deg)`;
            if (sH3)   sH3.style.transform   = `translateY(${p * -50}px)  rotate(${p * 60}deg)`;
            sDots.forEach((d, i) => {
                d.style.transform = `translateY(${p * -(35 + i * 20)}px)`;
            });
        }
    }

    // Tie into the existing scroll listener with rAF throttle
    let secPxTicking = false;
    window.addEventListener('scroll', () => {
        if (!secPxTicking) {
            requestAnimationFrame(() => {
                updateSectionParallax();
                secPxTicking = false;
            });
            secPxTicking = true;
        }
    }, { passive: true });

    // Paint on load so initial state is correct
    requestAnimationFrame(updateSectionParallax);