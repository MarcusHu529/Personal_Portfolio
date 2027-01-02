/* ==========================================================================
   WEIHANG HU — CONCISE PORTFOLIO & COMMAND PALETTE RUNTIME
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 11 Concrete Computer Science & Software Engineering Projects */
    const PROJECTS = [
        {
            id: 'lego-moc-model',
            code: '01',
            title: 'lego-moc-model',
            domain: 'ai',
            domainLabel: 'ML · LP',
            tagClass: 'tag--opt',
            year: '2026',
            repo: 'https://github.com/MarcusHu529/lego-moc-model',
            summary:
                'Autoregressive Qwen3-0.6B LoRA model generating buildable 16x16 LEGO structures via constrained DSL decoding and LP physics verification.',
            highlights: [
                'Token-level grammar trie & legal coordinate masking.',
                'O(1)/brick voxel collision, stud-bond & cantilever checks.',
                'SciPy HiGHS LP static equilibrium DPO + .ldr / BOM export.'
            ],
            snippet:
`# <part> <color> <rot> <y> <x> <z>
b2x4      red    r0   0 2 3
p2x4      white  r90  3 5 3
door1x4x6 brown  r0   0 6 2`,
            tags: ['Python', 'PyTorch', 'Qwen3 LoRA', 'SciPy LP', 'LDraw']
        },
        {
            id: 'akzonobel-monitoring',
            code: '02',
            title: 'Smart Equipment Monitoring (AkzoNobel)',
            domain: 'systems',
            domainLabel: 'ML Platform',
            tagClass: 'tag--opt',
            year: '2026',
            summary:
                'Predictive-maintenance platform built for AkzoNobel forecasting industrial equipment breakdowns from live sensor streams and SAP maintenance records.',
            highlights: [
                'Ingested Sensorfact API telemetry into VictoriaMetrics joined with SAP records in PostgreSQL.',
                'Python ML failure-prediction pipeline dispatching automated email and push alerts.',
                'React/Next.js dashboard prioritizing alerts by severity & confidence; containerized with Docker.'
            ],
            snippet:
`# Sensorfact (VictoriaMetrics) + SAP (PostgreSQL)
features = join_telemetry_and_sap(window="24h")
risk     = breakdown_model.predict_proba(features)
dispatch_alerts(risk, threshold=0.80)`,
            tags: ['Python', 'React / Next.js', 'PostgreSQL', 'VictoriaMetrics', 'Docker']
        },
        {
            id: 'deutschflow',
            code: '03',
            title: 'DeutschFlow PWA',
            domain: 'systems',
            domainLabel: 'Offline PWA',
            tagClass: 'tag--sys',
            year: '2026',
            repo: 'https://github.com/MarcusHu529/DeutschFlow-A1',
            summary:
                'Zero-backend offline PWA with a 3-pass SRS engine, timed drills, Web Audio synthesis, and local speech shadowing.',
            highlights: [
                'Service Worker offline cache + strict JSON schema validation.',
                '51 automated Node.js and Python unit tests.'
            ],
            snippet:
`$ node --test tests/engine.test.mjs
$ python3 tests/markdown_to_json.test.py -v`,
            tags: ['JavaScript', 'PWA', 'Web Audio', 'Python']
        },
        {
            id: 'tiny-shakespeare',
            code: '04',
            title: 'tiny-shakespeare',
            domain: 'ai',
            domainLabel: 'Transformers',
            tagClass: 'tag--nrl',
            year: '2026',
            repo: 'https://github.com/MarcusHu529/tiny-shakespeare',
            summary:
                'Pre-LayerNorm GPT-2 autoregressive language model trained from scratch in PyTorch.',
            highlights: [
                'Causal multi-head self-attention with 1/sqrt(d_k) scaling.',
                'Weight-tied token embeddings and residual Pre-LN stack.'
            ],
            snippet:
`scores = (Q @ K.transpose(-2, -1)) / sqrt(d_k)
attn   = softmax(causal_mask(scores)) @ V`,
            tags: ['Python', 'PyTorch', 'GPT-2', 'Deep Learning']
        },
        {
            id: 'multivariate-d3',
            code: '05',
            title: 'Multivariate Vehicle Explorer',
            domain: 'vision',
            domainLabel: 'D3.js Vis',
            tagClass: 'tag--vis',
            year: '2026',
            repo: 'https://github.com/MarcusHu529/datavis-a2',
            live: 'https://menocsk27.github.io/datavis-a2/',
            summary:
                'Interactive D3.js visual analytics app encoding 4 simultaneous vehicle metrics with 6-attribute drill-down and SPLOM views.',
            highlights: [
                'Planar X/Y, size, and equal-lightness categorical encoding.',
                'Interactive point selection and pairwise SPLOM projections.'
            ],
            snippet:
`svg.selectAll('circle.datum')
   .attr('cx', d => x(d.hp))
   .attr('cy', d => y(d.mpg))
   .attr('r',  d => r(d.weight));`,
            tags: ['D3.js', 'JavaScript', 'SVG', 'Data Vis']
        },
        {
            id: 'vscode-ai-assistant',
            code: '06',
            title: 'VS Code AI Extension',
            domain: 'systems',
            domainLabel: 'IDE Tooling',
            tagClass: 'tag--sys',
            year: '2025',
            summary:
                'VS Code extension with an AI-powered chatbot delivering real-time code feedback via modular OOP front-end and back-end components.',
            highlights: [
                'Reusable OOP components across extension host and Webview UI.',
                'Custom API layer for seamless front-end / back-end data exchange.'
            ],
            snippet:
`interface FeedbackService {
  exchange(payload: CodeContext): Promise<FeedbackResponse>;
}`,
            tags: ['TypeScript', 'VS Code API', 'OOP', 'REST API']
        },
        {
            id: 'spartan-dine-in',
            code: '07',
            title: 'MSU Dine-In & Seatshare',
            domain: 'systems',
            domainLabel: 'Android',
            tagClass: 'tag--sys',
            year: '2025',
            repo: 'https://github.com/MarcusHu529/MarcusHu529-Seatshare',
            summary:
                'Android app for 7 campus dining halls with live menu scraping, GPS proximity sorting, SQLite cache, and Firebase sync.',
            highlights: [
                'JSoup + OkHttp background scraper with SQLite offline cache.',
                'GPS proximity ranking and Firebase real-time telemetry.'
            ],
            snippet:
`List<DiningHall> halls = repo.rankByGps(loc);
MenuUpdateService.enqueueSync(ctx, date);`,
            tags: ['Android', 'Java', 'Firebase', 'SQLite']
        },
        {
            id: 'fps-game-3d',
            code: '08',
            title: '3D FPS Engine Module',
            domain: 'games',
            domainLabel: 'Unity 3D',
            tagClass: 'tag--src',
            year: '2025',
            summary:
                'Unity 3D first-person gameplay module with kinematic movement, raycast ballistics, and FSM enemy AI.',
            highlights: [
                'Fixed-timestep player controller and raycast hit detection.',
                'Autonomous patrol / pursuit / attack enemy state machines.'
            ],
            snippet:
`if (Physics.Raycast(origin, dir, out var hit, range))
  hit.collider.GetComponent<IDamageable>()?.Hit(dmg);`,
            tags: ['Unity 3D', 'C#', 'Physics', 'FSM AI']
        },
        {
            id: 'ai-tool-research',
            code: '09',
            title: 'AI Developer UX Research',
            domain: 'ai',
            domainLabel: 'AI UX',
            tagClass: 'tag--nrl',
            year: '2025',
            summary:
                'Benchmark evaluation of human-in-the-loop interaction patterns and latency feedback across AI coding tools.',
            highlights: [
                'Evaluated context visibility, diff granularity, and error recovery.',
                'Produced structured interaction design benchmarks.'
            ],
            snippet:
`axes = ["context", "diff_scope", "latency", "recovery"]`,
            tags: ['AI Tooling', 'UX Research', 'Benchmarks']
        },
        {
            id: 'game-prototype-design',
            code: '10',
            title: 'Destructible State Prototype',
            domain: 'games',
            domainLabel: 'Unity C#',
            tagClass: 'tag--src',
            year: '2024',
            summary:
                'Team-built Unity prototype implementing deterministic intact-to-fractured object state transitions.',
            highlights: [
                'Modular mesh, collider, and rigidbody fracture swaps.',
                'Collaborative game prototype iteration and playtesting.'
            ],
            snippet:
`intactMesh.SetActive(false);
fracturedRoot.SetActive(true);`,
            tags: ['Unity', 'C#', 'State Machines']
        },
        {
            id: 'fetal-state-predictor',
            code: '11',
            title: 'Fetal State Predictor',
            domain: 'ai',
            domainLabel: 'ML Data',
            tagClass: 'tag--nrl',
            year: '2022',
            repo: 'https://github.com/MarcusHu529/Fetal-State-Predictor',
            summary:
                'Cardiotocography data decomposition, preprocessing, and neural classification workflow predicting fetal health states.',
            highlights: [
                'Decomposed and cleaned multi-feature clinical datasets for predictive modeling.',
                'Prepared standardized feature pipelines feeding TensorFlow/Keras classifiers.'
            ],
            snippet:
`X_clean = decompose_and_normalize(raw_ctg_signals)
preds   = classifier.predict(X_clean)`,
            tags: ['Python', 'Data Preprocessing', 'TensorFlow', 'Keras']
        }
    ];

    window.PORTFOLIO_PROJECTS = PROJECTS;

    /* THEME */
    function initTheme() {
        let saved = 'dark';
        try {
            saved = localStorage.getItem('wh_ide_theme') || 'dark';
        } catch (_) {}
        applyTheme(saved);

        document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const cur = document.documentElement.getAttribute('data-theme') || 'dark';
                const next = cur === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                try {
                    localStorage.setItem('wh_ide_theme', next);
                } catch (_) {}
            });
        });
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
            const isLight = theme === 'light';
            btn.setAttribute('aria-pressed', String(isLight));
            const label = btn.querySelector('[data-theme-label]');
            if (label) label.textContent = isLight ? 'LIGHT' : 'DARK';
        });
    }

    /* MOBILE NAV */
    function initMobileNav() {
        const btn = document.getElementById('ide-menu-btn');
        const nav = document.getElementById('ide-mobile-nav');
        if (!btn || !nav) return;

        btn.addEventListener('click', () => {
            const open = !nav.classList.contains('is-open');
            nav.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', String(open));
        });
    }

    /* PROJECTS REGISTRY */
    function initProjectsRegistry() {
        const tbody = document.getElementById('projects-tbody');
        const gridContainer = document.getElementById('projects-grid-view');
        const splitWrap = document.getElementById('registry-split');
        const inspectorPane = document.getElementById('project-inspector-pane');
        const inspector = document.getElementById('project-inspector-body');
        const countEl = document.getElementById('projects-count');
        if (!tbody || !inspector) return;

        let activeFilter = 'all';
        let searchQuery = '';
        let selectedId = PROJECTS[0].id;

        const params = new URLSearchParams(window.location.search);
        const initialParam = params.get('project') || params.get('inspect');
        if (initialParam && PROJECTS.some((p) => p.id === initialParam)) {
            selectedId = initialParam;
        }

        function esc(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        function getFiltered() {
            return PROJECTS.filter((p) => {
                if (activeFilter !== 'all' && p.domain !== activeFilter) return false;
                if (!searchQuery) return true;
                return `${p.title} ${p.domainLabel} ${p.summary} ${p.tags.join(' ')}`.toLowerCase().includes(searchQuery);
            });
        }

        function selectFromUser(id) {
            selectedId = id;
            render();
            if (window.innerWidth <= 1024 && inspectorPane && !inspectorPane.hidden) {
                inspectorPane.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'nearest'
                });
            }
        }

        function renderInspector(proj) {
            if (!proj) {
                inspector.innerHTML = '<p class="mono" style="color:var(--fg-muted);">No matching project.</p>';
                return;
            }

            const links = [];
            if (proj.repo) {
                links.push(`<a href="${esc(proj.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">GitHub &#8599;</a>`);
            }
            if (proj.live) {
                links.push(`<a href="${esc(proj.live)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">Live Demo &#8599;</a>`);
            }
            links.push(`<a href="contact.html?subject=${encodeURIComponent(proj.title)}" class="btn btn--ghost btn--sm">Inquire</a>`);

            inspector.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span class="tag ${esc(proj.tagClass)}">${esc(proj.domainLabel)}</span>
                    <span class="mono" style="font-size:0.74rem;color:var(--fg-muted);">${esc(proj.year)}</span>
                </div>
                <h2 class="mono" style="font-size:1.15rem;margin:10px 0 6px;">${esc(proj.title)}</h2>
                <p style="font-size:0.89rem;color:var(--fg-secondary);">${esc(proj.summary)}</p>
                <div class="btn-row" style="margin-top:12px;">${links.join('')}</div>

                <div class="inspector-section">
                    <div class="inspector-label">Highlights</div>
                    <ul class="inspector-list">${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Snippet</div>
                    <pre class="inspector-code"><code>${esc(proj.snippet)}</code></pre>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Stack</div>
                    <div class="tag-list">${proj.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
                </div>
            `;
        }

        function render() {
            const list = getFiltered();
            if (countEl) countEl.textContent = `${list.length} / ${PROJECTS.length}`;
            if (list.length && !list.some((p) => p.id === selectedId)) {
                selectedId = list[0].id;
            }

            tbody.innerHTML = '';
            list.forEach((p) => {
                const tr = document.createElement('tr');
                tr.className = 'selectable-row' + (p.id === selectedId ? ' is-selected' : '');
                tr.tabIndex = 0;
                tr.setAttribute('role', 'button');
                tr.setAttribute('aria-pressed', String(p.id === selectedId));
                tr.innerHTML = `
                    <td class="mono col-num" style="color:var(--accent);font-weight:600;">${esc(p.code)}</td>
                    <td class="mono col-project" style="font-weight:600;color:var(--fg-primary);">${esc(p.title)}</td>
                    <td class="col-domain"><span class="tag ${esc(p.tagClass)}">${esc(p.domainLabel)}</span></td>
                    <td class="mono col-year" style="font-size:0.75rem;color:var(--fg-muted);">${esc(p.year)}</td>
                `;
                tr.addEventListener('click', () => selectFromUser(p.id));
                tr.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectFromUser(p.id);
                    }
                });
                tbody.appendChild(tr);
            });

            if (gridContainer) {
                gridContainer.innerHTML = '';
                list.forEach((p) => {
                    const card = document.createElement('article');
                    card.className = 'proj-card';
                    const repoBtn = p.repo
                        ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">Repo &#8599;</a>`
                        : '';
                    card.innerHTML = `
                        <div>
                            <div class="proj-card__top">
                                <span class="tag ${esc(p.tagClass)}">${esc(p.domainLabel)}</span>
                                <span class="mono" style="font-size:0.73rem;color:var(--fg-muted);">${esc(p.year)}</span>
                            </div>
                            <h3 class="proj-card__title">${esc(p.title)}</h3>
                            <p class="proj-card__desc">${esc(p.summary)}</p>
                        </div>
                        <div class="proj-card__footer">
                            <span class="proj-card__stack" title="${esc(p.tags.join(' · '))}">${esc(p.tags.slice(0, 2).join(' · '))}</span>
                            <div class="btn-row">
                                ${repoBtn}
                                <button type="button" class="btn btn--primary btn--sm" data-inspect-switch="${esc(p.id)}">Spec</button>
                            </div>
                        </div>
                    `;
                    gridContainer.appendChild(card);
                });

                gridContainer.querySelectorAll('[data-inspect-switch]').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        selectedId = btn.dataset.inspectSwitch;
                        setViewMode('split');
                        render();
                    });
                });
            }

            renderInspector(list.find((p) => p.id === selectedId) || null);
        }

        function setViewMode(mode) {
            const tablePane = document.getElementById('projects-table-pane');
            document.querySelectorAll('[data-view-mode]').forEach((b) => {
                b.setAttribute('aria-pressed', String(b.dataset.viewMode === mode));
            });
            const isGrid = mode === 'grid';
            splitWrap.classList.toggle('is-grid-mode', isGrid);
            if (tablePane) tablePane.hidden = isGrid;
            if (inspectorPane) inspectorPane.hidden = isGrid;
            if (gridContainer) gridContainer.hidden = !isGrid;
        }

        document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFilter = btn.dataset.projFilter;
                document.querySelectorAll('[data-proj-filter]').forEach((b) => {
                    b.setAttribute('aria-pressed', String(b === btn));
                });
                render();
            });
        });

        document.getElementById('projects-search')?.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            render();
        });

        document.querySelectorAll('[data-view-mode]').forEach((btn) => {
            btn.addEventListener('click', () => setViewMode(btn.dataset.viewMode));
        });

        render();
    }

    /* CONTACT FORM */
    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const subj = new URLSearchParams(window.location.search).get('subject');
        const msgInput = document.getElementById('message');
        if (subj && msgInput && !msgInput.value) {
            msgInput.value = `Re: ${subj}\n\n`;
        }

        const fields = [
            { id: 'name', errId: 'name-error', check: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.') },
            { id: 'email', errId: 'email-error', check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email.') },
            { id: 'message', errId: 'message-error', check: (v) => (v.trim().length >= 10 ? '' : 'Message should be at least 10 characters.') }
        ];

        function validateField(f, force) {
            const el = document.getElementById(f.id);
            const err = document.getElementById(f.errId);
            if (!el || !err) return true;
            const msg = f.check(el.value);
            if (msg && (force || el.dataset.touched === 'true')) {
                el.setAttribute('aria-invalid', 'true');
                err.textContent = msg;
                return false;
            }
            if (!msg) {
                el.removeAttribute('aria-invalid');
                err.textContent = '';
            }
            return !msg;
        }

        fields.forEach((f) => {
            const el = document.getElementById(f.id);
            if (!el) return;
            el.addEventListener('blur', () => {
                if (el.value.trim()) {
                    el.dataset.touched = 'true';
                    validateField(f, false);
                }
            });
            el.addEventListener('input', () => {
                if (el.getAttribute('aria-invalid') === 'true') validateField(f, true);
            });
        });

        form.addEventListener('submit', (e) => {
            let firstBad = null;
            fields.forEach((f) => {
                const el = document.getElementById(f.id);
                if (el) el.dataset.touched = 'true';
                if (!validateField(f, true) && !firstBad) firstBad = el;
            });
            if (firstBad) {
                e.preventDefault();
                firstBad.focus();
                return;
            }
            if (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
                e.preventDefault();
                const st = document.getElementById('contact-status');
                if (st) {
                    st.hidden = false;
                    st.textContent = 'Validated locally. Submits via POST on production.';
                }
            }
        });
    }

    /* COMMAND PALETTE */
    function initCommandPalette() {
        const backdrop = document.createElement('div');
        backdrop.className = 'cmd-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.setAttribute('aria-label', 'Command palette');

        backdrop.innerHTML = `
            <div class="cmd-modal">
                <div class="cmd-input-wrap">
                    <span class="cmd-prompt">&gt;</span>
                    <label for="cmd-palette-input" class="sr-only">Jump to page or project</label>
                    <input type="text" id="cmd-palette-input" class="cmd-input" placeholder="Jump to page or project..." autocomplete="off" spellcheck="false">
                    <button type="button" class="ide-tool-btn" id="cmd-close-btn" style="min-height:26px;padding:0 8px;">ESC</button>
                </div>
                <ul class="cmd-list" id="cmd-palette-list" role="listbox"></ul>
            </div>
        `;
        document.body.appendChild(backdrop);

        const input = document.getElementById('cmd-palette-input');
        const listEl = document.getElementById('cmd-palette-list');
        let lastFocus = null;
        let activeIdx = 0;
        let items = [];

        function catalog() {
            const base = [
                { title: 'index.ts — Overview', sub: 'Home & selected projects', kind: 'PAGE', url: 'index.html' },
                { title: 'projects.json — All Projects (11)', sub: 'Filterable index & code specs', kind: 'PAGE', url: 'portfolio.html' },
                { title: 'profile.md — About', sub: 'Education & stack', kind: 'PAGE', url: 'about.html' },
                { title: 'contact.sh — Contact', sub: 'Email, GitHub & message form', kind: 'PAGE', url: 'contact.html' },
                { title: 'Toggle Dark / Light Theme', sub: 'Switch editor theme', kind: 'CMD', action: () => document.querySelector('[data-theme-toggle]')?.click() },
                { title: 'GitHub @MarcusHu529', sub: 'github.com/MarcusHu529', kind: 'EXT', url: 'https://github.com/MarcusHu529', external: true }
            ];
            PROJECTS.forEach((p) => {
                base.push({
                    title: p.title,
                    sub: p.tags.join(' · '),
                    kind: p.code,
                    url: `portfolio.html?project=${encodeURIComponent(p.id)}`
                });
            });
            return base;
        }

        function run(it) {
            if (!it) return;
            close();
            if (it.action) it.action();
            else if (it.external) window.open(it.url, '_blank', 'noopener,noreferrer');
            else if (it.url) location.href = it.url;
        }

        function renderList() {
            const q = input.value.trim().toLowerCase();
            const all = catalog();
            items = q ? all.filter((i) => `${i.title} ${i.sub}`.toLowerCase().includes(q)) : all;
            if (activeIdx >= items.length) activeIdx = 0;
            listEl.innerHTML = '';

            if (!items.length) {
                listEl.innerHTML = '<li class="mono" style="padding:12px;font-size:0.78rem;color:var(--fg-muted);">No match.</li>';
                return;
            }

            items.forEach((it, idx) => {
                const li = document.createElement('li');
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'cmd-item' + (idx === activeIdx ? ' is-active' : '');
                btn.innerHTML = '<div><span class="cmd-item__title"></span><span class="cmd-item__sub"></span></div><span class="cmd-item__kind"></span>';
                btn.querySelector('.cmd-item__title').textContent = it.title;
                btn.querySelector('.cmd-item__sub').textContent = it.sub;
                btn.querySelector('.cmd-item__kind').textContent = it.kind;
                btn.addEventListener('click', () => run(it));
                li.appendChild(btn);
                listEl.appendChild(li);
            });
        }

        function open(trigger) {
            lastFocus = trigger || document.activeElement;
            backdrop.classList.add('is-open');
            document.body.classList.add('modal-lock');
            input.value = '';
            activeIdx = 0;
            renderList();
            setTimeout(() => input.focus(), 20);
        }

        function close() {
            backdrop.classList.remove('is-open');
            document.body.classList.remove('modal-lock');
            if (lastFocus?.focus) lastFocus.focus();
        }

        document.querySelectorAll('[data-open-palette]').forEach((b) => b.addEventListener('click', () => open(b)));
        document.getElementById('cmd-close-btn')?.addEventListener('click', close);
        backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
        input.addEventListener('input', () => { activeIdx = 0; renderList(); });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); activeIdx = (activeIdx + 1) % items.length; renderList(); }
            else if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); activeIdx = (activeIdx - 1 + items.length) % items.length; renderList(); }
            else if (e.key === 'Enter') { e.preventDefault(); run(items[activeIdx]); }
        });
        document.addEventListener('keydown', (e) => {
            const isOpen = backdrop.classList.contains('is-open');
            if (e.key === 'Escape' && isOpen) { e.preventDefault(); close(); }
            else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); isOpen ? close() : open(); }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initMobileNav();
        initProjectsRegistry();
        initContactForm();
        initCommandPalette();
    });
})();
