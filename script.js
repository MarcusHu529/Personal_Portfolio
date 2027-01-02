/* ==========================================================================
   WEIHANG (MARCUS) HU — PORTFOLIO & COMMAND PALETTE RUNTIME
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. CONCRETE ENGINEERING PROJECT REGISTRY (11 Builds)
       ---------------------------------------------------------------------- */
    const PROJECTS = [
        {
            id: 'lego-moc-model',
            code: 'PRJ-01',
            title: 'lego-moc-model',
            domain: 'ai',
            domainLabel: 'ML · Constrained Decoding · LP',
            tagClass: 'tag--opt',
            year: '2026',
            status: 'ACTIVE_DEV',
            repo: 'https://github.com/MarcusHu529/lego-moc-model',
            summary:
                'Autoregressive Qwen3-0.6B LoRA model generating and completing 16x16 micro-architecture LEGO builds via a compact semantic DSL, stateful LogitsProcessor masks, O(1) voxel/stud validation, and SciPy HiGHS LP static equilibrium DPO.',
            architecture: [
                'Compact bottom-up raster DSL (<part> <color> <rot> <y> <x> <z>) keeping 200-brick builds under ~1.8k tokens.',
                'Stateful token-level grammar trie + legal y/x/z coordinate masking during autoregressive decoding.',
                'O(1)/brick online validator enforcing voxel non-intersection, stud/antistud bonding, cantilever bounds, and ground connectivity.',
                'SciPy HiGHS Linear Programming static equilibrium check generating verifiable-physics preference pairs for offline DPO, exporting .ldr + BrickLink XML + CSV BOM.'
            ],
            snippet:
`# Compact Semantic Brick DSL (y -> x -> z raster order)
b2x4      red       r0   0  2  3   # 2x4 brick @ baseplate y=0
p2x4      white     r90  3  5  3   # 1 brick = 3 plate units
door1x4x6 brown     r0   0  6  2   # atomic solid -> frame+leaf on .ldr export
s2x2      dark_red  r180 9  2  3   # LP equilibrium + O(1) stud-bond verified`,
            tags: ['Python', 'PyTorch', 'Qwen3-0.6B LoRA', 'SciPy HiGHS LP', 'Constrained Decoding', 'LDraw']
        },
        {
            id: 'design-optimization',
            code: 'PRJ-02',
            title: 'Design Optimization (Eli Lilly)',
            domain: 'systems',
            domainLabel: 'Enterprise Software · Optimization',
            tagClass: 'tag--opt',
            year: '2026',
            status: 'SHIPPED',
            image: 'DesignOptimization.png',
            summary:
                'Enterprise software built in partnership with Eli Lilly for product-line budgeting, constraint evaluation, and multi-parameter design optimization.',
            architecture: [
                'Modeled cross-product budget allocations and engineering trade-offs under hard resource constraints.',
                'Delivered interactive scenario comparison workflows for Eli Lilly engineering stakeholders.',
                'Built modular validation and optimization pipelines replacing manual spreadsheet iteration.'
            ],
            snippet:
`// Constrained Product-Line Budget Allocation
minimize   cost(x) = sum_i c_i * x_i
subject to sum_i A_{k,i} * x_i <= budget_k,  forall k in Constraints
           x_i in FeasibleDesignSpace(i)`,
            tags: ['Optimization', 'Software Architecture', 'Eli Lilly Partner', 'Python', 'SQL']
        },
        {
            id: 'deutschflow',
            code: 'PRJ-03',
            title: 'DeutschFlow PWA',
            domain: 'systems',
            domainLabel: 'Offline PWA · SRS & Audio Engine',
            tagClass: 'tag--sys',
            year: '2026',
            status: 'LIVE',
            repo: 'https://github.com/MarcusHu529/DeutschFlow-A1',
            summary:
                'Zero-backend offline Progressive Web App featuring a 3-pass spaced-repetition engine, timed article speed drills, Web Audio synthesis, local MediaRecorder speech shadowing, and 51 automated unit tests.',
            architecture: [
                'Service Worker offline asset cache paired with strict Schema 1.0 JSON import and backup validation.',
                'Isolated state machines for 10-minute sessions, cross-deck mixing, and audio-first blind listening.',
                '43 Node.js engine unit tests and 8 Python Markdown-to-JSON compiler tests guarding zero-regression releases.'
            ],
            snippet:
`// Automated Engine & Compiler Verification Suite (51 unit tests)
$ node --test tests/engine.test.mjs
$ python3 tests/markdown_to_json.test.py -v`,
            tags: ['JavaScript', 'PWA / Service Worker', 'Web Audio API', 'Python', 'Unit Testing']
        },
        {
            id: 'tiny-shakespeare',
            code: 'PRJ-04',
            title: 'tiny-shakespeare',
            domain: 'ai',
            domainLabel: 'Deep Learning · Transformers',
            tagClass: 'tag--nrl',
            year: '2026',
            status: 'VERIFIED',
            repo: 'https://github.com/MarcusHu529/tiny-shakespeare',
            summary:
                'Pre-LayerNorm GPT-2 autoregressive language model implemented and trained in PyTorch to generate Shakespearean prose via causal multi-head self-attention.',
            architecture: [
                'Implemented Pre-LayerNorm residual blocks: x + MHA(LN(x)) and x + FFN(LN(x)) with 4x hidden expansion.',
                'Applied weight tying between input token embeddings and output vocabulary projection logits.',
                'Scaled causal dot-product attention (1/sqrt(d_k)) stabilizing gradient flow across deep stacks.'
            ],
            snippet:
`scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_k)
scores = scores.masked_fill(causal_mask == 0, float("-inf"))
attn   = torch.softmax(scores, dim=-1) @ V`,
            tags: ['Python', 'PyTorch', 'GPT-2', 'Causal Self-Attention', 'Autoregressive LM']
        },
        {
            id: 'multivariate-d3',
            code: 'PRJ-05',
            title: 'Multivariate Vehicle Explorer',
            domain: 'vision',
            domainLabel: 'Visual Analytics · D3.js',
            tagClass: 'tag--vis',
            year: '2026',
            status: 'LIVE',
            repo: 'https://github.com/MarcusHu529/datavis-a2',
            live: 'https://menocsk27.github.io/datavis-a2/',
            summary:
                'Interactive D3.js multivariate data visualization web app encoding 4 simultaneous vehicle attributes across planar and retinal channels with 6-attribute point drill-down and SPLOM projection views.',
            architecture: [
                'Mapped quantitative performance metrics to planar X/Y scales and area channels alongside equal-lightness categorical hues.',
                'Sanitized anomalous raw CSV records and implemented interactive point selection with detailed 6-attribute inspection.',
                'Designed pairwise Scatterplot Matrix (SPLOM) comparisons across n(n-1)/2 attribute combinations.'
            ],
            snippet:
`// Multi-Channel SVG Attribute Binding (D3.js)
svg.selectAll('circle.datum')
   .attr('cx', d => xScale(d.horsepower))
   .attr('cy', d => yScale(d.mpg))
   .attr('r',  d => rScale(d.weight))
   .attr('fill', d => colorScale(d.origin));`,
            tags: ['D3.js', 'JavaScript', 'SVG', 'Multivariate Analytics', 'Interactive UI']
        },
        {
            id: 'vscode-ai-assistant',
            code: 'PRJ-06',
            title: 'VS Code AI Assistant',
            domain: 'systems',
            domainLabel: 'Developer Tooling · IDE Extension',
            tagClass: 'tag--sys',
            year: '2025',
            status: 'VERIFIED',
            image: 'VscodeAiExtension.png',
            summary:
                'Modular Object-Oriented VS Code extension delivering contextual in-editor code feedback and interactive diagnostics.',
            architecture: [
                'Decoupled editor buffer context extraction, LLM transport providers, and Webview UI panels via OOP interfaces.',
                'Minimized extension host blocking through asynchronous response streaming.'
            ],
            snippet:
`interface CodeFeedbackProvider {
  analyzeSelection(ctx: EditorSelectionContext): Promise<DiagnosticPatch[]>;
}`,
            tags: ['TypeScript', 'VS Code API', 'OOP Architecture', 'Developer Tooling']
        },
        {
            id: 'spartan-dine-in',
            code: 'PRJ-07',
            title: 'MSU Dine-In & Seatshare',
            domain: 'systems',
            domainLabel: 'Mobile Systems · Android & Firebase',
            tagClass: 'tag--sys',
            year: '2025',
            status: 'VERIFIED',
            image: 'SpartanDineIn.png',
            repo: 'https://github.com/MarcusHu529/MarcusHu529-Seatshare',
            summary:
                'Android client-server application for 7 campus dining halls featuring live JSoup menu scraping, GPS proximity ranking, SQLite caching, crowdsourced occupancy, and Firebase backend services.',
            architecture: [
                'Built background menu scraping (JSoup + OkHttp) with local SQLite caching via MenuDatabaseHelper.',
                'Ranked closest dining halls dynamically using Android LocationManager GPS coordinates and Google Maps intents.',
                'Centralized Firebase Analytics, Auth, and Firestore synchronization through FirebaseManager.'
            ],
            snippet:
`// Proximity-Sorted Hall Discovery + SQLite Cache Fallback
List<DiningHall> halls = hallRepo.rankByDistance(userLocation);
MenuUpdateService.enqueueLiveSync(context, selectedDate, mealWindow);`,
            tags: ['Android', 'Java', 'Firebase', 'SQLite', 'JSoup / OkHttp']
        },
        {
            id: 'fetal-state-predictor',
            code: 'PRJ-08',
            title: 'Fetal State Predictor',
            domain: 'ai',
            domainLabel: 'Applied ML · TensorFlow',
            tagClass: 'tag--nrl',
            year: '2024',
            status: 'TRAINED',
            image: 'FetalStatePredictor.png',
            repo: 'https://github.com/MarcusHu529/Fetal-State-Predictor',
            summary:
                'Supervised neural classification web application predicting fetal health states from cardiotocography features using TensorFlow and Keras.',
            architecture: [
                'Preprocessed multi-feature clinical cardiotocogram signals with standardized feature scaling.',
                'Trained a multi-class Keras dense neural network exposed via a web inference interface.'
            ],
            snippet:
`model = keras.Sequential([
    layers.Dense(64, activation="relu", input_shape=(n_features,)),
    layers.Dense(32, activation="relu"),
    layers.Dense(3, activation="softmax")
])`,
            tags: ['Python', 'TensorFlow', 'Keras', 'Neural Networks', 'Web App']
        },
        {
            id: 'fps-game-3d',
            code: 'PRJ-09',
            title: '3D FPS Engine Module',
            domain: 'games',
            domainLabel: '3D Simulation · Unity C#',
            tagClass: 'tag--src',
            year: '2025',
            status: 'PLAYABLE',
            image: '3DFPSGame.png',
            summary:
                'First-person 3D gameplay architecture in Unity featuring custom kinematic movement, raycast/collider hit registration, and autonomous enemy state machines.',
            architecture: [
                'Programmed deterministic fixed-timestep player kinematics and raycast ballistic collision checks.',
                'Built finite-state enemy AI (patrol, line-of-sight acquisition, pursuit, attack).'
            ],
            snippet:
`if (Physics.Raycast(muzzleOrigin, aimDir, out RaycastHit hit, maxRange, hitMask)) {
    hit.collider.GetComponent<IDamageable>()?.ApplyImpulse(damage, hit.point);
}`,
            tags: ['Unity 3D', 'C#', 'Finite State Machines', '3D Physics']
        },
        {
            id: 'game-prototype-design',
            code: 'PRJ-10',
            title: 'Destructible State Prototype',
            domain: 'games',
            domainLabel: 'Game Systems · Unity C#',
            tagClass: 'tag--src',
            year: '2025',
            status: 'PLAYABLE',
            image: 'GamePrototypeDesign.png',
            summary:
                'Team-engineered Unity gameplay prototype focusing on modular core mechanics and deterministic intact-to-fractured object state transitions.',
            architecture: [
                'Encapsulated intact/damaged/destroyed mesh, collider, and rigidbody swap lifecycles.',
                'Coordinated multi-developer prefab and scene integration workflows in Git.'
            ],
            snippet:
`public void TransitionToFractured(Vector3 impactForce) {
    intactMesh.SetActive(false);
    fracturedRoot.SetActive(true);
    foreach (var rb in shardBodies) rb.AddForce(impactForce, ForceMode.Impulse);
}`,
            tags: ['Unity', 'C#', 'State Transitions', 'Git Team Workflow']
        },
        {
            id: 'ai-tool-research',
            code: 'PRJ-11',
            title: 'AI Developer UX Research',
            domain: 'ai',
            domainLabel: 'AI Systems · UX Evaluation',
            tagClass: 'tag--nrl',
            year: '2025',
            status: 'PUBLISHED',
            image: 'AiToolResearch.png',
            summary:
                'Systematic investigation of modern AI developer tools evaluating human-in-the-loop interaction patterns, feedback latency, and structured visual documentation.',
            architecture: [
                'Benchmarked prompt-to-patch workflows and error-recovery affordances across AI coding interfaces.',
                'Synthesized actionable UI/UX architecture guidelines and technical comparison reports.'
            ],
            snippet:
`// Evaluation Dimensions
metrics = ["context_visibility", "diff_granularity", "latency_feedback", "recovery_cost"]`,
            tags: ['AI Systems', 'Developer UX', 'Benchmarking', 'Technical Documentation']
        }
    ];

    window.PORTFOLIO_PROJECTS = PROJECTS;

    /* ----------------------------------------------------------------------
       2. THEME CONTROLLER (DARK DEFAULT + PERSISTENT LIGHT TOGGLE)
       ---------------------------------------------------------------------- */
    function initTheme() {
        let saved = 'dark';
        try {
            saved = localStorage.getItem('wh_ide_theme') || 'dark';
        } catch (_) {
            saved = 'dark';
        }
        applyTheme(saved);

        document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme') || 'dark';
                const next = current === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                try {
                    localStorage.setItem('wh_ide_theme', next);
                } catch (_) {
                    /* ignore */
                }
            });
        });
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
            const isLight = theme === 'light';
            btn.setAttribute('aria-pressed', String(isLight));
            const label = btn.querySelector('[data-theme-label]');
            if (label) {
                label.textContent = isLight ? 'LIGHT' : 'DARK';
            }
        });
    }

    /* ----------------------------------------------------------------------
       3. MOBILE BUFFER MENU
       ---------------------------------------------------------------------- */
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

    /* ----------------------------------------------------------------------
       4. PROJECTS MASTER-DETAIL REGISTRY (portfolio.html)
       ---------------------------------------------------------------------- */
    function initProjectsRegistry() {
        const tbody = document.getElementById('projects-tbody');
        const gridContainer = document.getElementById('projects-grid-view');
        const splitWrap = document.getElementById('registry-split');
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

        function escapeHtml(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        function getFiltered() {
            return PROJECTS.filter((p) => {
                const matchDomain = activeFilter === 'all' || p.domain === activeFilter;
                if (!matchDomain) return false;
                if (!searchQuery) return true;
                const hay = `${p.code} ${p.title} ${p.domainLabel} ${p.summary} ${p.tags.join(' ')}`.toLowerCase();
                return hay.includes(searchQuery);
            });
        }

        function renderInspector(proj) {
            if (!proj) {
                inspector.innerHTML = '<p class="mono" style="color:var(--fg-muted);">No matching build selected. Adjust filter or search query.</p>';
                return;
            }

            const links = [];
            if (proj.repo) {
                links.push(`<a href="${escapeHtml(proj.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">GitHub Repo &#8599;</a>`);
            }
            if (proj.live) {
                links.push(`<a href="${escapeHtml(proj.live)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">Live Demo &#8599;</a>`);
            }
            links.push(`<a href="contact.html?subject=${encodeURIComponent(proj.title)}" class="btn btn--ghost btn--sm">Discuss Build</a>`);

            const archItems = proj.architecture.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
            const tagsHtml = proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
            const imgHtml = proj.image
                ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)} preview" class="inspector-thumb" loading="lazy">`
                : '';

            inspector.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                    <span class="tag ${escapeHtml(proj.tagClass)}">${escapeHtml(proj.code)} :: ${escapeHtml(proj.domainLabel)}</span>
                    <span class="mono" style="font-size:0.74rem;color:var(--fg-muted);">${escapeHtml(proj.year)} · ${escapeHtml(proj.status)}</span>
                </div>
                <h2 class="mono" style="font-size:1.22rem;margin:10px 0 6px;">${escapeHtml(proj.title)}</h2>
                <p style="font-size:0.92rem;color:var(--fg-secondary);">${escapeHtml(proj.summary)}</p>
                ${imgHtml}
                <div class="btn-row" style="margin-top:14px;">${links.join('')}</div>

                <div class="inspector-section">
                    <div class="inspector-label">Architecture &amp; Implementation</div>
                    <ul class="inspector-list">${archItems}</ul>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Code / Kernel Snippet</div>
                    <pre class="inspector-code"><code>${escapeHtml(proj.snippet)}</code></pre>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Tech Stack</div>
                    <div class="tag-list">${tagsHtml}</div>
                </div>
            `;
        }

        function render() {
            const list = getFiltered();
            if (countEl) {
                countEl.textContent = `${list.length} / ${PROJECTS.length} BUILDS`;
            }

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
                tr.dataset.id = p.id;
                tr.innerHTML = `
                    <td class="mono" style="color:var(--accent);font-weight:600;white-space:nowrap;">${escapeHtml(p.code)}</td>
                    <td>
                        <div class="mono" style="font-weight:600;color:var(--fg-primary);">${escapeHtml(p.title)}</div>
                        <div style="font-size:0.78rem;color:var(--fg-muted);">${escapeHtml(p.tags.slice(0, 3).join(' · '))}</div>
                    </td>
                    <td><span class="tag ${escapeHtml(p.tagClass)}">${escapeHtml(p.domainLabel.split('·')[0].trim())}</span></td>
                    <td class="mono" style="font-size:0.75rem;color:var(--fg-muted);white-space:nowrap;">${escapeHtml(p.year)}</td>
                    <td class="mono" style="font-size:0.74rem;color:var(--fg-secondary);white-space:nowrap;">${p.repo ? 'REPO &#8599;' : 'SPEC'}</td>
                `;
                tr.addEventListener('click', () => {
                    selectedId = p.id;
                    render();
                });
                tr.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectedId = p.id;
                        render();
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
                        ? `<a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">GitHub &#8599;</a>`
                        : '';
                    card.innerHTML = `
                        <div>
                            <div class="proj-card__top">
                                <span class="proj-card__id">${escapeHtml(p.code)} · ${escapeHtml(p.year)}</span>
                                <span class="tag ${escapeHtml(p.tagClass)}">${escapeHtml(p.domainLabel)}</span>
                            </div>
                            <h3 class="proj-card__title">${escapeHtml(p.title)}</h3>
                            <p class="proj-card__desc">${escapeHtml(p.summary)}</p>
                        </div>
                        <pre class="proj-card__spec"><code>${escapeHtml(p.snippet.split('\n').slice(0, 3).join('\n'))}</code></pre>
                        <div class="proj-card__footer">
                            <div class="tag-list">${p.tags.slice(0, 3).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
                            <div class="btn-row">
                                ${repoBtn}
                                <button type="button" class="btn btn--primary btn--sm" data-inspect-switch="${escapeHtml(p.id)}">Inspect</button>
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

            const currentObj = list.find((p) => p.id === selectedId) || null;
            renderInspector(currentObj);
        }

        function setViewMode(mode) {
            const tablePane = document.getElementById('projects-table-pane');
            const inspectorPane = document.getElementById('project-inspector-pane');
            document.querySelectorAll('[data-view-mode]').forEach((b) => {
                b.setAttribute('aria-pressed', String(b.dataset.viewMode === mode));
            });
            if (mode === 'grid') {
                splitWrap.classList.add('is-grid-mode');
                if (tablePane) tablePane.hidden = true;
                if (inspectorPane) inspectorPane.hidden = true;
                if (gridContainer) gridContainer.hidden = false;
            } else {
                splitWrap.classList.remove('is-grid-mode');
                if (tablePane) tablePane.hidden = false;
                if (inspectorPane) inspectorPane.hidden = false;
                if (gridContainer) gridContainer.hidden = true;
            }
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

        const searchEl = document.getElementById('projects-search');
        if (searchEl) {
            searchEl.addEventListener('input', () => {
                searchQuery = searchEl.value.trim().toLowerCase();
                render();
            });
        }

        document.querySelectorAll('[data-view-mode]').forEach((btn) => {
            btn.addEventListener('click', () => setViewMode(btn.dataset.viewMode));
        });

        render();
    }

    /* ----------------------------------------------------------------------
       5. ACCESSIBLE CONTACT FORM VALIDATION (ui-ux-pro-max §8)
       ---------------------------------------------------------------------- */
    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const params = new URLSearchParams(window.location.search);
        const subj = params.get('subject');
        const msgInput = document.getElementById('message');
        if (subj && msgInput && !msgInput.value) {
            msgInput.value = `Regarding project: ${subj}\n\n`;
        }

        const fields = [
            {
                id: 'name',
                errId: 'name-error',
                validate: (v) => (v.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).')
            },
            {
                id: 'email',
                errId: 'email-error',
                validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address (e.g. name@domain.com).')
            },
            {
                id: 'message',
                errId: 'message-error',
                validate: (v) => (v.trim().length >= 10 ? '' : 'Enter a message of at least 10 characters.')
            }
        ];

        function checkField(f, forceShow) {
            const input = document.getElementById(f.id);
            const errEl = document.getElementById(f.errId);
            if (!input || !errEl) return true;
            const msg = f.validate(input.value);
            if (msg && (forceShow || input.dataset.touched === 'true')) {
                input.setAttribute('aria-invalid', 'true');
                errEl.textContent = msg;
                return false;
            }
            if (!msg) {
                input.removeAttribute('aria-invalid');
                errEl.textContent = '';
            }
            return !msg;
        }

        fields.forEach((f) => {
            const input = document.getElementById(f.id);
            if (!input) return;
            input.addEventListener('blur', () => {
                if (input.value.trim().length > 0) {
                    input.dataset.touched = 'true';
                    checkField(f, false);
                }
            });
            input.addEventListener('input', () => {
                if (input.getAttribute('aria-invalid') === 'true') {
                    checkField(f, true);
                }
            });
        });

        form.addEventListener('submit', (e) => {
            let firstInvalid = null;
            fields.forEach((f) => {
                const input = document.getElementById(f.id);
                if (input) input.dataset.touched = 'true';
                const ok = checkField(f, true);
                if (!ok && !firstInvalid) firstInvalid = input;
            });

            if (firstInvalid) {
                e.preventDefault();
                firstInvalid.focus();
                return;
            }

            if (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                e.preventDefault();
                const status = document.getElementById('contact-status');
                if (status) {
                    status.hidden = false;
                    status.textContent = 'Local preview validation passed. On production hosting, this payload submits via POST.';
                }
            }
        });
    }

    /* ----------------------------------------------------------------------
       6. GLOBAL COMMAND PALETTE (Ctrl+K / Cmd+K)
       ---------------------------------------------------------------------- */
    function initCommandPalette() {
        const backdrop = document.createElement('div');
        backdrop.className = 'cmd-backdrop';
        backdrop.id = 'cmd-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.setAttribute('aria-label', 'Quick jump command palette');

        backdrop.innerHTML = `
            <div class="cmd-modal">
                <div class="cmd-input-wrap">
                    <span class="cmd-prompt">&gt;</span>
                    <label for="cmd-palette-input" class="sr-only">Search buffers and projects</label>
                    <input type="text" id="cmd-palette-input" class="cmd-input" placeholder="Jump to buffer or project (e.g. lego, lilly, d3, pwa)..." autocomplete="off" spellcheck="false">
                    <button type="button" class="ide-tool-btn" id="cmd-close-btn" style="min-height:28px;padding:0 8px;">ESC</button>
                </div>
                <ul class="cmd-list" id="cmd-palette-list" role="listbox"></ul>
            </div>
        `;
        document.body.appendChild(backdrop);

        const input = document.getElementById('cmd-palette-input');
        const listEl = document.getElementById('cmd-palette-list');
        const closeBtn = document.getElementById('cmd-close-btn');
        let lastFocus = null;
        let activeIdx = 0;
        let currentItems = [];

        function buildCatalog() {
            const items = [
                { title: 'index.ts — Engineer Overview', sub: 'Root summary, featured builds & stack matrix', kind: 'BUFFER', url: 'index.html' },
                { title: 'projects.json — Build Registry (11)', sub: 'Filterable architecture table & code inspector', kind: 'BUFFER', url: 'portfolio.html' },
                { title: 'profile.md — Background & Engineering Specs', sub: 'TU Dresden M.Sc. CS, MSU B.S. CS, stack & quality gates', kind: 'BUFFER', url: 'about.html' },
                { title: 'contact.sh — Direct Endpoints', sub: 'GitHub & inquiry dispatch', kind: 'BUFFER', url: 'contact.html' },
                { title: 'Toggle Dark / Light IDE Theme', sub: 'Switch high-contrast dark slate and paper light tokens', kind: 'ACTION', action: () => document.querySelector('[data-theme-toggle]')?.click() },
                { title: 'Open GitHub @MarcusHu529', sub: 'github.com/MarcusHu529', kind: 'EXT', url: 'https://github.com/MarcusHu529', external: true }
            ];

            PROJECTS.forEach((p) => {
                items.push({
                    title: `${p.code} :: ${p.title}`,
                    sub: p.domainLabel + ' — ' + p.tags.slice(0, 3).join(', '),
                    kind: 'PROJECT',
                    url: `portfolio.html?project=${encodeURIComponent(p.id)}`
                });
            });

            return items;
        }

        function executeItem(item) {
            if (!item) return;
            closePalette();
            if (typeof item.action === 'function') {
                item.action();
                return;
            }
            if (item.external) {
                window.open(item.url, '_blank', 'noopener,noreferrer');
                return;
            }
            if (item.url) {
                window.location.href = item.url;
            }
        }

        function renderList() {
            const q = input.value.trim().toLowerCase();
            const all = buildCatalog();
            currentItems = q
                ? all.filter((it) => `${it.title} ${it.sub} ${it.kind}`.toLowerCase().includes(q))
                : all;

            if (activeIdx >= currentItems.length) activeIdx = 0;
            listEl.innerHTML = '';

            if (!currentItems.length) {
                const li = document.createElement('li');
                li.className = 'mono';
                li.style.padding = '14px';
                li.style.fontSize = '0.8rem';
                li.style.color = 'var(--fg-muted)';
                li.textContent = 'No matching buffer or project.';
                listEl.appendChild(li);
                return;
            }

            currentItems.forEach((it, idx) => {
                const li = document.createElement('li');
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'cmd-item' + (idx === activeIdx ? ' is-active' : '');
                btn.innerHTML = `
                    <div>
                        <span class="cmd-item__title"></span>
                        <span class="cmd-item__sub"></span>
                    </div>
                    <span class="cmd-item__kind"></span>
                `;
                btn.querySelector('.cmd-item__title').textContent = it.title;
                btn.querySelector('.cmd-item__sub').textContent = it.sub;
                btn.querySelector('.cmd-item__kind').textContent = it.kind;
                btn.addEventListener('click', () => executeItem(it));
                li.appendChild(btn);
                listEl.appendChild(li);
            });
        }

        function openPalette(trigger) {
            lastFocus = trigger || document.activeElement;
            backdrop.classList.add('is-open');
            document.body.classList.add('modal-lock');
            input.value = '';
            activeIdx = 0;
            renderList();
            setTimeout(() => input.focus(), 30);
        }

        function closePalette() {
            backdrop.classList.remove('is-open');
            document.body.classList.remove('modal-lock');
            if (lastFocus && typeof lastFocus.focus === 'function') {
                lastFocus.focus();
            }
        }

        document.querySelectorAll('[data-open-palette]').forEach((btn) => {
            btn.addEventListener('click', () => openPalette(btn));
        });

        closeBtn.addEventListener('click', closePalette);
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closePalette();
        });

        input.addEventListener('input', () => {
            activeIdx = 0;
            renderList();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (currentItems.length) {
                    activeIdx = (activeIdx + 1) % currentItems.length;
                    renderList();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (currentItems.length) {
                    activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
                    renderList();
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                executeItem(currentItems[activeIdx]);
            }
        });

        document.addEventListener('keydown', (e) => {
            const isOpen = backdrop.classList.contains('is-open');
            if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                closePalette();
                return;
            }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (isOpen) closePalette();
                else openPalette();
            }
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
