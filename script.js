/* ==========================================================================
   WEIHANG HU — INTERACTIVE CHOREOGRAPHY & PROJECT ARCHIVE CONTROLLER
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       PROJECT DATA REGISTRY (Authentic Portfolio Projects)
       ---------------------------------------------------------------------- */
    const PROJECTS_DATA = {
        'spartan-dine-in': {
            title: 'MSU Dine-In App',
            category: 'Mobile & Systems · Android',
            image: 'SpartanDineIn.png',
            description:
                'Developed an Android app for MSU Dining Halls featuring real-time occupancy crowdsourcing, a favorites system, and remote database integration.',
            tags: ['Android', 'Java / Kotlin', 'Remote DB', 'Real-Time Crowdsourcing']
        },
        'ai-tool-research': {
            title: 'AI Tool Research',
            category: 'Research & UI/UX · AI',
            image: 'AiToolResearch.png',
            description:
                'Conducting research on modern AI tools with a focus on UI/UX patterns. Creating comprehensive visual documentation and reports.',
            tags: ['AI Systems', 'UI/UX Analysis', 'Visual Documentation', 'Research']
        },
        'vscode-ai-assistant': {
            title: 'VS Code AI Assistant',
            category: 'Developer Tooling · AI',
            image: 'VscodeAiExtension.png',
            description:
                'Designed an AI-powered chatbot extension for real-time code feedback using a modular architecture and Object Oriented Programming.',
            tags: ['VS Code API', 'TypeScript / JS', 'OOP Architecture', 'LLM Feedback']
        },
        'game-prototype-design': {
            title: 'Game Prototype Design',
            category: 'Game Engineering · Mechanics',
            image: 'GamePrototypeDesign.png',
            description:
                'Collaborated in a team to implement core mechanics and object transitions (intact/destroyed states) for a game prototype.',
            tags: ['Unity', 'C#', 'State Transitions', 'Team Collaboration']
        },
        'fps-game-3d': {
            title: '3D FPS Game',
            category: '3D Simulation · Unity & C#',
            image: '3DFPSGame.png',
            description:
                'Constructed a 3D first-person shooter using Unity. Programmed player movement, AI behaviors, and collision detection systems.',
            tags: ['Unity 3D', 'C#', 'AI Behaviors', 'Physics & Collision']
        },
        'design-optimization': {
            title: 'Design Optimization',
            category: 'Enterprise Software · Eli Lilly',
            image: 'DesignOptimization.png',
            description:
                'Partnered with Eli Lilly to develop a software solution for budgeting and design optimization across their product line.',
            tags: ['Eli Lilly Partner', 'Optimization', 'Software Engineering', 'Budgeting']
        },
        'fetal-state-predictor': {
            title: 'Fetal State Predictor',
            category: 'Neural Networks · TensorFlow',
            image: 'FetalStatePredictor.png',
            description:
                'Developed a web app to predict fetal health status using Neural Networks. Used TensorFlow/Keras for analysis.',
            tags: ['Python', 'TensorFlow', 'Keras', 'Neural Networks', 'Web App']
        }
    };

    /* ----------------------------------------------------------------------
       1. FULL-SCREEN MENU OVERLAY & 2x2 GALLERY HOVER SWAP
       ---------------------------------------------------------------------- */
    function initNavigation() {
        const hamBtn = document.getElementById('nav-ham-btn');
        const overlay = document.getElementById('nav-overlay');
        if (!hamBtn || !overlay) return;

        const navLinks = overlay.querySelectorAll('.nav-overlay-link[data-preview]');
        const galleryCards = overlay.querySelectorAll('.nav-gallery-card[data-card]');
        const defaultCard = document.body.dataset.page || 'home';

        function setPreviewCard(cardKey) {
            galleryCards.forEach((card) => {
                card.classList.toggle('is-active', card.dataset.card === cardKey);
            });
        }

        function toggleMenu(forceState) {
            const shouldOpen =
                typeof forceState === 'boolean'
                    ? forceState
                    : !overlay.classList.contains('is-open');

            overlay.classList.toggle('is-open', shouldOpen);
            overlay.setAttribute('aria-hidden', String(!shouldOpen));
            hamBtn.setAttribute('aria-expanded', String(shouldOpen));
            hamBtn.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
            document.body.classList.toggle('nav-open', shouldOpen);

            if (shouldOpen) {
                setPreviewCard(defaultCard);
                const firstLink = overlay.querySelector('.nav-overlay-link');
                if (firstLink) {
                    setTimeout(() => firstLink.focus({ preventScroll: true }), 180);
                }
            }
        }

        hamBtn.addEventListener('click', () => toggleMenu());

        navLinks.forEach((link) => {
            const previewKey = link.dataset.preview;
            link.addEventListener('mouseenter', () => setPreviewCard(previewKey));
            link.addEventListener('focus', () => setPreviewCard(previewKey));
            link.addEventListener('click', () => toggleMenu(false));
        });

        const linksList = overlay.querySelector('.nav-overlay-links');
        if (linksList) {
            linksList.addEventListener('mouseleave', () => setPreviewCard(defaultCard));
        }

        overlay.querySelectorAll('.nav-overlay-inquiries, .nav-overlay-socials a').forEach((el) => {
            el.addEventListener('click', () => toggleMenu(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
                toggleMenu(false);
                hamBtn.focus();
            }
        });

        setPreviewCard(defaultCard);
    }

    /* ----------------------------------------------------------------------
       2. ADAPTIVE HEADER THEME OBSERVER
       ---------------------------------------------------------------------- */
    function initAdaptiveNavTheme() {
        const themedSections = Array.from(
            document.querySelectorAll('main [data-nav-theme], footer[data-nav-theme]')
        );
        if (!themedSections.length) return;

        let ticking = false;

        function updateNavTheme() {
            ticking = false;
            const probeY = 44;
            let activeTheme = themedSections[0].dataset.navTheme || 'light';

            for (const sec of themedSections) {
                const rect = sec.getBoundingClientRect();
                if (rect.top <= probeY && rect.bottom > probeY) {
                    activeTheme = sec.dataset.navTheme;
                    break;
                }
            }

            if (document.body.dataset.navTheme !== activeTheme) {
                document.body.dataset.navTheme = activeTheme;
            }

            document.body.classList.toggle('is-scrolled', window.scrollY > 40);
        }

        function requestUpdate() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateNavTheme);
            }
        }

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate, { passive: true });
        updateNavTheme();
    }

    /* ----------------------------------------------------------------------
       3. HERO CURSOR 3D TILT & TOPOGRAPHIC PARALLAX
       ---------------------------------------------------------------------- */
    function initHeroTilt() {
        if (prefersReducedMotion) return;
        const hero = document.querySelector('.hero-stage');
        const emblem = document.getElementById('hero-emblem-wrap');
        if (!hero || !emblem) return;

        const contourSvg = hero.querySelector('.contour-bg svg');
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let rafId = null;

        function animate() {
            currentX += (targetX - currentX) * 0.085;
            currentY += (targetY - currentY) * 0.085;

            const rotY = currentX * 8;
            const rotX = -currentY * 8;
            emblem.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${(currentX * 10).toFixed(1)}px, ${(currentY * 10).toFixed(1)}px, 0)`;

            if (contourSvg) {
                contourSvg.style.transform = `translate3d(${(-currentX * 14).toFixed(1)}px, ${(-currentY * 14).toFixed(1)}px, 0)`;
            }

            if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
                rafId = window.requestAnimationFrame(animate);
            } else {
                rafId = null;
            }
        }

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            if (!rafId) rafId = window.requestAnimationFrame(animate);
        });

        hero.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
            if (!rafId) rafId = window.requestAnimationFrame(animate);
        });
    }

    /* ----------------------------------------------------------------------
       4. SCROLL REVEAL & WIPE CHOREOGRAPHY
       ---------------------------------------------------------------------- */
    function initScrollReveals() {
        const targets = document.querySelectorAll('.reveal-up, .wipe-reveal');
        if (!targets.length) return;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
        );

        targets.forEach((el) => observer.observe(el));
    }

    /* ----------------------------------------------------------------------
       5. PROJECT DETAIL MODAL & PORTFOLIO FILTERING
       ---------------------------------------------------------------------- */
    function initProjectModal() {
        const modal = document.getElementById('project-modal');
        if (!modal) return;

        const closeBtn = document.getElementById('project-modal-close');
        const thumbEl = document.getElementById('modal-project-img');
        const catEl = document.getElementById('modal-project-cat');
        const titleEl = document.getElementById('modal-project-title');
        const descEl = document.getElementById('modal-project-desc');
        const tagsEl = document.getElementById('modal-project-tags');

        let lastTrigger = null;

        function openModal(projectId, triggerEl) {
            const data = PROJECTS_DATA[projectId];
            if (!data) return;

            lastTrigger = triggerEl || document.activeElement;
            thumbEl.src = data.image;
            thumbEl.alt = data.title;
            catEl.textContent = data.category;
            titleEl.textContent = data.title;
            descEl.textContent = data.description;

            tagsEl.innerHTML = '';
            data.tags.forEach((tag) => {
                const span = document.createElement('span');
                span.className = 'tag-chip';
                span.textContent = tag;
                tagsEl.appendChild(span);
            });

            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
            if (closeBtn) closeBtn.focus();
        }

        function closeModal() {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        }

        document.querySelectorAll('.hall-card[data-project]').forEach((card) => {
            card.addEventListener('click', () => {
                openModal(card.dataset.project, card);
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) {
                closeModal();
            }
        });
    }

    function initPortfolioFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
        const projectCards = document.querySelectorAll('#archive-grid .hall-card[data-category]');
        if (!filterButtons.length || !projectCards.length) return;

        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                filterButtons.forEach((b) => {
                    b.setAttribute('aria-pressed', String(b === btn));
                });

                projectCards.forEach((card) => {
                    const categories = (card.dataset.category || '').split(' ');
                    const matches = filter === 'all' || categories.includes(filter);
                    card.classList.toggle('is-hidden', !matches);
                });
            });
        });
    }

    /* ----------------------------------------------------------------------
       BOOTSTRAP
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initAdaptiveNavTheme();
        initHeroTilt();
        initScrollReveals();
        initProjectModal();
        initPortfolioFilters();
    });
})();
