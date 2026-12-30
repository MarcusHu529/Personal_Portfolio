# Personal Portfolio — Weihang (Marcus) Hu

Code-native engineering portfolio and interactive cross-disciplinary Computer Science knowledge graph (`vault.graph`).

## Architecture & Buffers

- `index.html` (`index.ts`) — Engineer overview, executable specification block, KPI strip, featured builds, and Study Vault summary.
- `portfolio.html` (`projects.json`) — Filterable 12-project master-detail registry with split architecture/code inspector and grid mode.
- `vault.html` (`vault.graph`) — Standalone visualization of M.Sc. Computer Science themes scanned from the Obsidian Study Vault:
  - Interactive layered **Concept Dependency DAG** (SVG with upstream/downstream subgraph highlighting & keyboard navigation)
  - **Cross-Node Adjacency Matrix** view
  - **Sortable Accessible Concept Table** (`aria-sort`)
  - **Formal Math, Algorithm & Exam Pitfall Inspector** deep-linked to [`26WS_Study_Materials`](https://marcushu529.github.io/26WS_Study_Materials/)
  - **120 ECTS Specialization & Module Completion Telemetry**
- `about.html` (`profile.md`) — Academic history (TU Dresden M.Sc. CS, MSU B.S. CS), technical capability matrix, and verification-first workflow.
- `contact.html` (`contact.sh`) — Direct endpoints and accessible inquiry form.

## Design System

Built with `JetBrains Mono` + `IBM Plex Sans`, 1px structural borders, zero decorative stock/AI imagery, full keyboard navigation (`Ctrl+K` command palette), `prefers-reduced-motion` support, and WCAG AA high-contrast Dark/Light IDE themes.
