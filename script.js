/* ==========================================================================
   WEIHANG HU — INTERACTIVE ENGINEERING & HACKER SHELL CONTROLLER
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       PROJECT DATA REGISTRY (Authentic Portfolio Projects)
       ---------------------------------------------------------------------- */
    const PROJECTS_DATA = {
        'spartan-dine-in': {
            hex: '0x01',
            status: 'VERIFIED',
            domain: 'MOBILE_SYS',
            title: 'MSU Dine-In App',
            category: 'Mobile & Systems · Android',
            image: 'SpartanDineIn.png',
            description:
                'Developed an Android app for MSU Dining Halls featuring real-time occupancy crowdsourcing, a favorites system, and remote database integration.',
            tags: ['Android', 'Java / Kotlin', 'Remote DB', 'Real-Time Crowdsourcing']
        },
        'ai-tool-research': {
            hex: '0x02',
            status: 'ACTIVE',
            domain: 'AI_RESEARCH',
            title: 'AI Tool Research',
            category: 'Research & UI/UX · AI',
            image: 'AiToolResearch.png',
            description:
                'Conducting research on modern AI tools with a focus on UI/UX patterns. Creating comprehensive visual documentation and reports.',
            tags: ['AI Systems', 'UI/UX Analysis', 'Visual Documentation', 'Research']
        },
        'vscode-ai-assistant': {
            hex: '0x03',
            status: 'VERIFIED',
            domain: 'DEV_TOOLING',
            title: 'VS Code AI Assistant',
            category: 'Developer Tooling · AI',
            image: 'VscodeAiExtension.png',
            description:
                'Designed an AI-powered chatbot extension for real-time code feedback using a modular architecture and Object Oriented Programming.',
            tags: ['VS Code API', 'TypeScript / JS', 'OOP Architecture', 'LLM Feedback']
        },
        'game-prototype-design': {
            hex: '0x04',
            status: 'PLAYABLE',
            domain: 'GAME_DEV',
            title: 'Game Prototype Design',
            category: 'Game Engineering · Mechanics',
            image: 'GamePrototypeDesign.png',
            description:
                'Collaborated in a team to implement core mechanics and object transitions (intact/destroyed states) for a game prototype.',
            tags: ['Unity', 'C#', 'State Transitions', 'Team Collaboration']
        },
        'fps-game-3d': {
            hex: '0x05',
            status: 'PLAYABLE',
            domain: '3D_ENGINE',
            title: '3D FPS Game',
            category: '3D Simulation · Unity & C#',
            image: '3DFPSGame.png',
            description:
                'Constructed a 3D first-person shooter using Unity. Programmed player movement, AI behaviors, and collision detection systems.',
            tags: ['Unity 3D', 'C#', 'AI Behaviors', 'Physics & Collision']
        },
        'design-optimization': {
            hex: '0x06',
            status: 'PARTNERED',
            domain: 'ENTERPRISE',
            title: 'Design Optimization',
            category: 'Enterprise Software · Eli Lilly',
            image: 'DesignOptimization.png',
            description:
                'Partnered with Eli Lilly to develop a software solution for budgeting and design optimization across their product line.',
            tags: ['Eli Lilly Partner', 'Optimization', 'Software Engineering', 'Budgeting']
        },
        'fetal-state-predictor': {
            hex: '0x07',
            status: 'TRAINED',
            domain: 'NEURAL_ML',
            title: 'Fetal State Predictor',
            category: 'Neural Networks · TensorFlow',
            image: 'FetalStatePredictor.png',
            description:
                'Developed a web app to predict fetal health status using Neural Networks. Used TensorFlow/Keras for analysis.',
            tags: ['Python', 'TensorFlow', 'Keras', 'Neural Networks', 'Web App']
        }
    };

    let openProjectModalGlobal = null;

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
       3. HERO CURSOR 3D TILT, PCB PARALLAX & LIVE ROTATION TELEMETRY
       ---------------------------------------------------------------------- */
    function initHeroTilt() {
        if (prefersReducedMotion) return;
        const hero = document.querySelector('.hero-stage');
        const emblem = document.getElementById('hero-emblem-wrap');
        if (!hero || !emblem) return;

        const contourSvg = hero.querySelector('.contour-bg svg');
        const telemetryEl = document.getElementById('hero-telemetry');
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let rafId = null;

        function formatDeg(val) {
            const sign = val >= 0 ? '+' : '-';
            const abs = Math.abs(val).toFixed(1).padStart(4, '0');
            return `${sign}${abs}°`;
        }

        function animate() {
            currentX += (targetX - currentX) * 0.085;
            currentY += (targetY - currentY) * 0.085;

            const rotY = currentX * 8;
            const rotX = -currentY * 8;
            emblem.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${(currentX * 10).toFixed(1)}px, ${(currentY * 10).toFixed(1)}px, 0)`;

            if (contourSvg) {
                contourSvg.style.transform = `translate3d(${(-currentX * 14).toFixed(1)}px, ${(-currentY * 14).toFixed(1)}px, 0)`;
            }

            if (telemetryEl) {
                telemetryEl.textContent = `ROT ${formatDeg(rotX)} / ${formatDeg(rotY)}`;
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
       4. CIPHER TEXT-SCRAMBLE DECODE EFFECT
       ---------------------------------------------------------------------- */
    const CIPHER_CHARS = '01ABCDEFX/#_[]<>';

    function scrambleElement(el) {
        if (prefersReducedMotion || !el) return;
        const original = el.dataset.scrambleText || el.textContent;
        el.dataset.scrambleText = original;

        const length = original.length;
        const duration = 560;
        const start = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const revealedCount = Math.floor(progress * length);
            let output = '';

            for (let i = 0; i < length; i++) {
                const ch = original[i];
                if (ch === ' ' || ch === '/' || ch === ':' || ch === '·' || i < revealedCount) {
                    output += ch;
                } else {
                    output += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
                }
            }

            el.textContent = output;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                el.textContent = original;
            }
        }

        window.requestAnimationFrame(step);
    }

    function initCipherScramble() {
        const targets = document.querySelectorAll('[data-scramble]');
        if (!targets.length || prefersReducedMotion) return;

        if (!('IntersectionObserver' in window)) {
            targets.forEach((el) => scrambleElement(el));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        scrambleElement(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.25 }
        );

        targets.forEach((el) => observer.observe(el));
    }

    /* ----------------------------------------------------------------------
       5. SCROLL REVEAL & WIPE CHOREOGRAPHY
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
       6. PROJECT DETAIL MODAL & PORTFOLIO FILTERING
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
        const hexEl = document.getElementById('modal-project-hex');
        const statusEl = document.getElementById('modal-project-status');
        const domainEl = document.getElementById('modal-project-domain');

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

            if (hexEl) hexEl.textContent = data.hex || '0x00';
            if (statusEl) statusEl.textContent = data.status || 'VERIFIED';
            if (domainEl) domainEl.textContent = data.domain || 'SYSTEMS';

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

        openProjectModalGlobal = openModal;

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

        // Support deep-linking from interactive shell: portfolio.html?inspect=<slug>
        const params = new URLSearchParams(window.location.search);
        const inspectSlug = params.get('inspect');
        if (inspectSlug && PROJECTS_DATA[inspectSlug]) {
            setTimeout(() => openModal(inspectSlug), 240);
        }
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
       7. HACKER OVERCLOCK MODE (PERSISTED IN SESSION)
       ---------------------------------------------------------------------- */
    function setOverclockState(enabled) {
        document.body.classList.toggle('is-overclocked', enabled);
        try {
            window.sessionStorage.setItem('wh_overclock', enabled ? '1' : '0');
        } catch (_) {
            // Ignore storage errors in restricted browsing modes
        }

        document.querySelectorAll('[data-toggle-overclock]').forEach((btn) => {
            btn.setAttribute('aria-pressed', String(enabled));
            btn.textContent = enabled ? 'OVERCLOCK: ON' : 'OVERCLOCK: OFF';
        });
    }

    function initOverclockToggle() {
        let initial = false;
        try {
            initial = window.sessionStorage.getItem('wh_overclock') === '1';
        } catch (_) {
            initial = false;
        }
        setOverclockState(initial);

        document.querySelectorAll('[data-toggle-overclock]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const next = !document.body.classList.contains('is-overclocked');
                setOverclockState(next);
            });
        });
    }

    /* ----------------------------------------------------------------------
       8. INTERACTIVE HACKER COMMAND SHELL (CTRL+K / ~ / HEADER >_ BUTTON)
       ---------------------------------------------------------------------- */
    function initCommandShell() {
        const drawer = document.createElement('div');
        drawer.className = 'cmd-drawer';
        drawer.id = 'cmd-drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-modal', 'true');
        drawer.setAttribute('aria-label', 'Interactive engineer terminal shell');
        drawer.setAttribute('aria-hidden', 'true');

        drawer.innerHTML = `
            <div class="cmd-window">
                <div class="cmd-bar">
                    <div class="cmd-bar__left">
                        <span class="cmd-bar__dot" aria-hidden="true"></span>
                        <span>WEIHANG@MSU:~/PORTFOLIO — INTERACTIVE SHELL</span>
                    </div>
                    <button type="button" class="cmd-bar__close" id="cmd-close-btn">ESC · CLOSE</button>
                </div>
                <div class="cmd-chips" role="toolbar" aria-label="Quick terminal commands">
                    <button type="button" class="cmd-chip" data-cmd="whoami">whoami</button>
                    <button type="button" class="cmd-chip" data-cmd="ls projects">ls projects</button>
                    <button type="button" class="cmd-chip" data-cmd="skills">skills</button>
                    <button type="button" class="cmd-chip" data-cmd="overclock">overclock</button>
                    <button type="button" class="cmd-chip" data-cmd="help">help</button>
                </div>
                <div class="cmd-output" id="cmd-output" aria-live="polite"></div>
                <form class="cmd-input-row" id="cmd-form" autocomplete="off">
                    <label for="cmd-input" class="cmd-prompt">weihang@msu:~$</label>
                    <input type="text" id="cmd-input" class="cmd-input" placeholder="Type 'help', 'ls projects', 'inspect 0x06', or 'overclock'..." spellcheck="false" autocomplete="off">
                </form>
            </div>
        `;

        document.body.appendChild(drawer);

        const outputEl = document.getElementById('cmd-output');
        const inputEl = document.getElementById('cmd-input');
        const formEl = document.getElementById('cmd-form');
        const closeBtn = document.getElementById('cmd-close-btn');

        const history = [];
        let historyIdx = -1;
        let lastTrigger = null;

        const COMMAND_NAMES = [
            'help',
            'whoami',
            'ls projects',
            'inspect',
            'skills',
            'goto home',
            'goto about',
            'goto projects',
            'goto contact',
            'github',
            'overclock',
            'clear',
            'exit'
        ];

        function appendLine(text, variant = '') {
            const div = document.createElement('div');
            div.className = variant ? `cmd-line cmd-line--${variant}` : 'cmd-line';
            div.textContent = text;
            outputEl.appendChild(div);
            outputEl.scrollTop = outputEl.scrollHeight;
            return div;
        }

        function bootBanner() {
            outputEl.innerHTML = '';
            appendLine('WEIHANG.DEV KERNEL v2.6 // MSU COMPUTER SCIENCE', 'accent');
            appendLine("Type 'help' for commands or click a quick-command chip above.", 'muted');
        }

        function openShell(triggerEl) {
            lastTrigger = triggerEl || document.activeElement;
            if (!outputEl.childElementCount) {
                bootBanner();
            }
            drawer.classList.add('is-open');
            drawer.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
            setTimeout(() => inputEl.focus(), 60);
        }

        function closeShell() {
            drawer.classList.remove('is-open');
            drawer.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        }

        function findProjectByQuery(query) {
            const q = query.trim().toLowerCase();
            if (!q) return null;
            const entries = Object.entries(PROJECTS_DATA);
            for (const [slug, proj] of entries) {
                if (
                    slug === q ||
                    proj.hex.toLowerCase() === q ||
                    proj.hex.toLowerCase().replace('0x', '') === q ||
                    proj.title.toLowerCase().includes(q)
                ) {
                    return [slug, proj];
                }
            }
            return null;
        }

        function runCommand(raw) {
            const trimmed = raw.trim();
            if (!trimmed) return;

            history.push(trimmed);
            historyIdx = history.length;

            appendLine(`weihang@msu:~$ ${trimmed}`, 'cmd');

            const lower = trimmed.toLowerCase();
            const parts = lower.split(/\s+/);
            const cmd = parts[0];
            const arg = trimmed.slice(cmd.length).trim();

            if (cmd === 'help' || cmd === '?') {
                appendLine('AVAILABLE COMMANDS:', 'accent');
                appendLine('  whoami                 Engineer profile & internship status');
                appendLine('  ls projects            List all 07 builds with hex IDs');
                appendLine('  inspect <0x01|name>    Open technical build dossier');
                appendLine('  skills                 Print core engineering stack matrix');
                appendLine('  goto <page>            Navigate: home | about | projects | contact');
                appendLine('  github                 Open GitHub repositories (MarcusHu529)');
                appendLine('  overclock              Toggle CRT scanline & telemetry boost');
                appendLine('  clear | exit           Clear terminal or close shell');
                return;
            }

            if (cmd === 'whoami') {
                appendLine('USER     : Weihang Hu (MarcusHu529)');
                appendLine('ROLE     : Computer Science Student @ Michigan State University');
                appendLine('FOCUS    : Software Engineering · Unity 3D Game Dev · Applied AI/ML');
                appendLine('PARTNER  : Enterprise Design Optimization w/ Eli Lilly');
                appendLine('STATUS   : [ACTIVE] Seeking Software / Games / AI Internship', 'accent');
                return;
            }

            if (cmd === 'ls' || cmd === 'projects') {
                appendLine('BUILD_ID  DOMAIN       TITLE', 'accent');
                Object.entries(PROJECTS_DATA).forEach(([slug, proj]) => {
                    const row = document.createElement('div');
                    row.className = 'cmd-line';
                    const padDomain = proj.domain.padEnd(12, ' ');
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'cmd-inline-btn';
                    btn.textContent = `${proj.hex}      ${padDomain} ${proj.title}`;
                    btn.addEventListener('click', () => runCommand(`inspect ${proj.hex}`));
                    row.appendChild(btn);
                    outputEl.appendChild(row);
                });
                appendLine("Tip: Click any build row above or run 'inspect 0x06'.", 'muted');
                outputEl.scrollTop = outputEl.scrollHeight;
                return;
            }

            if (cmd === 'inspect' || cmd === 'open' || cmd === 'cat') {
                const match = findProjectByQuery(arg);
                if (!match) {
                    appendLine(`Target '${arg || ''}' not found. Run 'ls projects' for valid IDs (0x01–0x07).`, 'err');
                    return;
                }
                const [slug, proj] = match;
                appendLine(`Opening dossier ${proj.hex} :: ${proj.title}...`, 'accent');
                if (openProjectModalGlobal) {
                    closeShell();
                    setTimeout(() => openProjectModalGlobal(slug), 180);
                } else {
                    window.location.href = `portfolio.html?inspect=${encodeURIComponent(slug)}`;
                }
                return;
            }

            if (cmd === 'skills' || cmd === 'stack') {
                appendLine('CORE STACK MATRIX:', 'accent');
                appendLine('  [01] SOFTWARE  : Python · C++ · SQL · Git · Android · OOP');
                appendLine('  [02] GAME DEV  : Unity 3D · C# · Physics · Enemy AI · State Machines');
                appendLine('  [03] WEB & AI  : TensorFlow · Keras · Neural Nets · HTML/CSS/JS');
                return;
            }

            if (cmd === 'goto' || cmd === 'cd') {
                const destMap = {
                    home: 'index.html',
                    '~': 'index.html',
                    index: 'index.html',
                    about: 'about.html',
                    projects: 'portfolio.html',
                    portfolio: 'portfolio.html',
                    contact: 'contact.html'
                };
                const target = destMap[arg.toLowerCase()];
                if (!target) {
                    appendLine(`Unknown destination '${arg}'. Try: home, about, projects, contact.`, 'err');
                    return;
                }
                appendLine(`Routing to /${target}...`, 'accent');
                window.location.href = target;
                return;
            }

            if (cmd === 'github') {
                appendLine('Opening https://github.com/MarcusHu529 ...', 'accent');
                window.open('https://github.com/MarcusHu529', '_blank', 'noopener,noreferrer');
                return;
            }

            if (cmd === 'overclock' || cmd === 'matrix' || cmd === 'hack') {
                const next = !document.body.classList.contains('is-overclocked');
                setOverclockState(next);
                appendLine(
                    next
                        ? 'OVERCLOCK ENGAGED // CRT scanline texture & telemetry boost active.'
                        : 'OVERCLOCK DISENGAGED // Standard editorial mode restored.',
                    'accent'
                );
                return;
            }

            if (cmd === 'clear' || cmd === 'cls') {
                bootBanner();
                return;
            }

            if (cmd === 'exit' || cmd === 'quit' || cmd === 'q') {
                closeShell();
                return;
            }

            appendLine(`Command not recognized: '${trimmed}'. Type 'help' to see available commands.`, 'err');
        }

        // Bind buttons that open the shell
        const headerBtn = document.getElementById('nav-cmd-btn');
        if (headerBtn) {
            headerBtn.addEventListener('click', () => openShell(headerBtn));
        }

        document.querySelectorAll('[data-open-cmd]').forEach((btn) => {
            btn.addEventListener('click', () => openShell(btn));
        });

        drawer.querySelectorAll('.cmd-chip[data-cmd]').forEach((chip) => {
            chip.addEventListener('click', () => {
                runCommand(chip.dataset.cmd);
                inputEl.focus();
            });
        });

        closeBtn.addEventListener('click', closeShell);

        drawer.addEventListener('click', (e) => {
            if (e.target === drawer) closeShell();
        });

        formEl.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = inputEl.value;
            inputEl.value = '';
            runCommand(val);
        });

        inputEl.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') {
                if (!history.length) return;
                e.preventDefault();
                historyIdx = Math.max(0, historyIdx - 1);
                inputEl.value = history[historyIdx] || '';
            } else if (e.key === 'ArrowDown') {
                if (!history.length) return;
                e.preventDefault();
                historyIdx = Math.min(history.length, historyIdx + 1);
                inputEl.value = history[historyIdx] || '';
            } else if (e.key === 'Tab') {
                e.preventDefault();
                const current = inputEl.value.trim().toLowerCase();
                if (!current) return;
                const match = COMMAND_NAMES.find((c) => c.startsWith(current));
                if (match) inputEl.value = match;
            }
        });

        // Global shortcuts: Ctrl/Cmd + K or backtick (`) when not typing
        document.addEventListener('keydown', (e) => {
            const isOpen = drawer.classList.contains('is-open');

            if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                closeShell();
                return;
            }

            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (isOpen) closeShell();
                else openShell();
                return;
            }

            const tag = (e.target && e.target.tagName) || '';
            const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable);
            if (!isTyping && e.key === '`') {
                e.preventDefault();
                if (isOpen) closeShell();
                else openShell();
            }
        });
    }

    /* ----------------------------------------------------------------------
       9. CONTACT FORM LIVE PAYLOAD BYTE COUNTER
       ---------------------------------------------------------------------- */
    function initContactTelemetry() {
        const form = document.getElementById('contact-form');
        const counterEl = document.getElementById('contact-payload-bytes');
        if (!form || !counterEl) return;

        const fields = form.querySelectorAll('input, textarea');
        const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

        function updateBytes() {
            let total = 0;
            fields.forEach((f) => {
                const val = f.value || '';
                total += encoder ? encoder.encode(val).length : val.length;
            });
            counterEl.textContent = `PAYLOAD: ${String(total).padStart(3, '0')} B`;
        }

        fields.forEach((f) => f.addEventListener('input', updateBytes));
        updateBytes();
    }

    /* ----------------------------------------------------------------------
       BOOTSTRAP
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initAdaptiveNavTheme();
        initHeroTilt();
        initCipherScramble();
        initScrollReveals();
        initProjectModal();
        initPortfolioFilters();
        initOverclockToggle();
        initCommandShell();
        initContactTelemetry();
    });
})();
