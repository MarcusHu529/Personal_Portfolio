/* ==========================================================================
   VAULT.GRAPH — CROSS-DISCIPLINARY CS KNOWLEDGE DAG, ADJACENCY MATRIX & TABLE
   Scanned from Marcus's TU Dresden WiSe 2026/27 Obsidian Study Vault
   ========================================================================== */

(function () {
    'use strict';

    const QUARTZ_BASE = 'https://marcushu529.github.io/26WS_Study_Materials/';

    const DOMAINS = {
        opt: { code: 'OPT', name: 'Optimization & Graph Cuts', color: 'var(--dom-opt)', tagClass: 'tag--opt', shape: 'rect' },
        nrl: { code: 'NRL', name: 'Operators & Neural Nets', color: 'var(--dom-nrl)', tagClass: 'tag--nrl', shape: 'circle' },
        src: { code: 'SRC', name: 'Heuristic & Symbolic Search', color: 'var(--dom-src)', tagClass: 'tag--src', shape: 'diamond' },
        sys: { code: 'SYS', name: 'Distributed Architecture', color: 'var(--dom-sys)', tagClass: 'tag--sys', shape: 'bar' },
        vis: { code: 'VIS', name: 'Perceptual Visualization', color: 'var(--dom-vis)', tagClass: 'tag--vis', shape: 'triangle' }
    };

    /* 18 Authentic Vault Nodes positioned across 3 Architectural Layers */
    const NODES = [
        /* ---------------- LAYER 0: MATHEMATICAL & SYSTEMS FOUNDATIONS ---------------- */
        {
            id: 'lp-duality',
            short: 'OPT-01',
            title: 'LP & Standard Form',
            domain: 'opt',
            layer: 0,
            x: 20,
            y: 44,
            courses: ['CV1 Lec 01', 'ML1 Lec 12'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/computer-vision/lectures/01---linear-and-integer-optimization/linear-programming',
            kernelPlain: 'min c^T x  s.t. Ax = b, x >= 0',
            intuition:
                'Unifies continuous relaxations and integer combinatorial decisions across Computer Vision, Machine Learning, and physical static equilibrium verification (lego-moc-model).',
            formula:
`Standard-Form Linear Program:
  min_{x in R^n}   z = c^T x
  subject to       A x = b,   x >= 0

Conversions:
  Unrestricted x in R  ->  x = x^+ - x^-  (x^+, x^- >= 0)
  a^T x <= b           ->  a^T x + s = b  (slack s >= 0)
  a^T x >= b           ->  a^T x - s = b  (surplus s >= 0)`,
            algorithm:
`# SciPy HiGHS LP Invocation Pattern (used in lego-moc-model)
res = scipy.optimize.linprog(c, A_ub=A_ub, b_ub=b_ub, A_eq=A_eq, b_eq=b_eq, method="highs")
# Optimal decision vector x* = res.x  !=  scalar objective value z* = res.fun`,
            pitfall:
                'Distinguish optimal decision vector x* in R^n from optimal objective value z* = c^T x* in R. Standard form strictly requires equality constraints Ax = b and nonnegativity x >= 0.',
            projectLink: 'portfolio.html?project=lego-moc-model'
        },
        {
            id: 'image-operators',
            short: 'NRL-01',
            title: 'Point & Linear Ops',
            domain: 'nrl',
            layer: 0,
            x: 20,
            y: 126,
            courses: ['CV1 Lec 02', 'CV1 Ex 01-02'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/computer-vision/lectures/02---operators-on-digital-images/operators',
            kernelPlain: 'xi_H(c) = c^- + (c^+ - c^-) H(c);  g = g_0 * g_1',
            intuition:
                'Transforms raw pixel lattices C^(n0 x n1) via pointwise intensity mappings (gamma, CDF equilibration) or shift-invariant neighborhood kernels (separable Gaussian smoothing & derivatives).',
            formula:
`Empirical CDF Equilibration:
  H(c) = (1 / (n_0 n_1)) * sum_{c' <= c} h(c')
  xi_H(c) = c^- + (c^+ - c^-) H(c)

Normalized 1D Gaussian Kernel:
  g(j) = exp(-j^2 / (2 sigma^2)) / sum_{k=-m}^{m} exp(-k^2 / (2 sigma^2))`,
            algorithm:
`// Fixed H -> Point Operator; Recomputed H_f per image -> Global Operator
// Separable 2D Gaussian reduces O(m^2) per pixel to O(2m):
Mat tmp = convolve_horizontal(f, g_0);
Mat out = convolve_vertical(tmp, g_1);`,
            pitfall:
                'Self-equilibration recomputes H from the whole image (making it a global operator, not a point operator) and does NOT guarantee a strictly uniform output histogram on discrete finite images.',
            projectLink: 'portfolio.html?project=comvis-26ws'
        },
        {
            id: 'linear-logreg',
            short: 'NRL-02',
            title: 'Convexity & LogReg',
            domain: 'nrl',
            layer: 0,
            x: 20,
            y: 208,
            courses: ['ML1 Lec 03', 'CV1 Ex 04'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/machine-learning/exercises/04---deciding-with-linear-functions-logistic-regression/ml-exercise-4',
            kernelPlain: 'min_theta sum log(1 + exp(-y_s <theta, x_s>)) + lambda ||theta||^2',
            intuition:
                'Maps linear scores <theta, x> to calibrated probabilities via the logistic sigmoid, yielding a globally convex negative log-likelihood solvable via gradient descent without local-minima traps.',
            formula:
`Sigmoid & Convex Logistic Objective:
  p(y_s = 1 | x_s, theta) = 1 / (1 + exp(-<theta, x_s>))
  L(theta) = sum_{s in S} ln(1 + exp(-(2 y_s - 1) <theta, x_s>)) + (lambda / 2) ||theta||_2^2`,
            algorithm:
`# Gradient Descent Step
# Subtracting grad_L moves opposite to steepest ascent
theta <- theta - eta * grad_L(theta)`,
            pitfall:
                'In constrained unsupervised PGMs (Partitioning / Multicut), supervised parameter learning decouples across edges because P(Z | Y) cancels, reducing directly to convex l2-regularized logistic regression!'
        },
        {
            id: 'informed-astar',
            short: 'SRC-01',
            title: 'A* & Dynamic Prog.',
            domain: 'src',
            layer: 0,
            x: 20,
            y: 290,
            courses: ['APSS Lec 01', 'APSS Tut 01'],
            track: 'Theoretical CS & Symbolic AI',
            slug: 'tud-26ws/advanced-problem-solving-and-search/lectures/01---uninformed-and-informed-search/traditional-search-algorithms-notes',
            kernelPlain: 'f(n) = g(n) + h(n);  h(n) <= h*(n)',
            intuition:
                'Guides systematic state-space exploration using problem-specific lower bounds h(n) while preserving completeness and path optimality before problems scale beyond exact tree search.',
            formula:
`A* Evaluation & Consistency:
  f(n) = g(n) + h(n)
  Admissible  : forall n,  0 <= h(n) <= h*(n)
  Consistent  : forall (n, a, n'),  h(n) <= c(n, a, n') + h(n')`,
            algorithm:
`// Tree-Search A* optimal if h is admissible
// Graph-Search A* optimal (without re-opening closed nodes) if h is consistent`,
            pitfall:
                'Admissibility alone guarantees optimality in Tree Search, NOT Graph Search with a closed list — Graph Search requires consistency (monotonicity) to avoid discarding a cheaper path to an already-closed state.'
        },
        {
            id: 'cap-dependability',
            short: 'SYS-01',
            title: 'CAP & Dependability',
            domain: 'sys',
            layer: 0,
            x: 20,
            y: 372,
            courses: ['DistSys Lec 01'],
            track: 'Systems Architecture',
            slug: 'tud-26ws/distributed-systems/lectures/01---foundations/foundations-of-distributed-systems',
            kernelPlain: 'Fault -> Error -> Failure;  Partition => C vs A',
            intuition:
                'Establishes timing/failure system models, horizontal vs. vertical scaling axes, availability quantification, and why network partitions force an explicit trade-off between strong consistency and availability.',
            formula:
`Dependability Chain & Availability:
  Fault (cause) -> Error (corrupted state) -> Failure (observable spec violation)
  Availability A = MTTF / (MTTF + MTTR)`,
            algorithm:
`// Under Network Partition (P):
// CP System: reject/block writes on minority/uncertain partition to preserve linearizability
// AP System: accept local writes, resolve divergence via eventual consistency`,
            pitfall:
                'CAP is NOT "pick any 2 of 3 at rest": real networks cannot eliminate partitions (P), so the architectural decision is strictly CP vs. AP *during* a partition.'
        },
        {
            id: 'perception-bertin',
            short: 'VIS-01',
            title: 'Perception & Bertin',
            domain: 'vis',
            layer: 0,
            x: 20,
            y: 454,
            courses: ['DataVis Lec 01-02'],
            track: 'Visual Computing & ML (Supplement)',
            slug: 'tud-26ws/data-visualization/lectures/02---perception/perception-notes',
            kernelPlain: 'Marks {Point, Line, Area} x 8 Visual Variables',
            intuition:
                'Grounds visual system design in human psychophysics: preattentive pop-out, Gestalt grouping laws, optical illusions (White/Hermann), and Bertin semiology of graphics.',
            formula:
`Bertin's 8 Visual Variables:
  Planar  (2): Position X, Position Y  [Associative, Selective, Ordered, Quantitative]
  Retinal (6): Size, Value (lightness), Texture, Color (hue), Orientation, Shape`,
            algorithm:
`// Expressiveness (mandatory): encode ALL data relations and NO false relations
// Effectiveness  (optimize) : assign most important attributes to highest-accuracy channels`,
            pitfall:
                'Color hue is associative and selective, NOT ordered! Encoding nominal categories with unequal bar lengths or non-uniform lightness injects a false perceptual ranking (violates expressiveness).'
        },

        /* ---------------- LAYER 1: CORE FORMULATIONS & PROTOCOLS ---------------- */
        {
            id: 'set-partitioning',
            short: 'OPT-02',
            title: 'Set Partition & PGM',
            domain: 'opt',
            layer: 1,
            x: 352,
            y: 44,
            courses: ['ML1 Lec 06-07'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/machine-learning/lectures/07---unsupervised---partitioning/partitioning-notes',
            kernelPlain: 'y_{ab} + y_{bc} - 1 <= y_{ac}  (y=1: same set)',
            intuition:
                'Partitions a finite set A into an unknown number of subsets by encoding equivalence relations on unordered pairs {a,b} via linear triangle transitivity inequalities.',
            formula:
`Transitivity Inequalities (y_{ab} = 1 iff a === b):
  forall distinct a, b, c in A:
    y_{ab} + y_{bc} - 1 <= y_{ac}

Joint PGM Factorization:
  P(X, Y, Z, Theta) = P(Z | Y) * prod_{s in S} P(Y_s | X_s, Theta) * prod_v P(Theta_v) * prod_s P(X_s)`,
            algorithm:
`# Training vs Inference Asymmetry:
# 1. Supervised (fix Y, optimize Theta): P(Z|Y) cancels -> independent convex LogReg!
# 2. Inference  (fix Theta, optimize Y): P(Z|Y) stays   -> NP-hard Clique Partition ILP!`,
            pitfall:
                'To prove partitioning is unsupervised under Lec 06 (forall s, b in {0,1}, exists y in Y: y_s = b), explicitly exhibit the two extreme valid vectors: finest partition y=(0..0) and coarsest y=(1..1).'
        },
        {
            id: 'multicut-cycles',
            short: 'OPT-03',
            title: 'Multicuts & Cycles',
            domain: 'opt',
            layer: 1,
            x: 352,
            y: 126,
            courses: ['CV1 Lec 05', 'ML1 Lec 08'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/computer-vision/lectures/05---segmentation-of-digital-images/segmentation-of-digital-images-notes',
            kernelPlain: '|C cap M| != 1  <=>  y_e <= sum_{f in C\\{e}} y_f',
            intuition:
                'Segments touching, appearance-identical structures (e.g. 3D EM neurons) into an unknown number of connected components without label-swapping symmetry, via a bijection between decompositions and edge multicuts.',
            formula:
`Minimum Cost Multicut ILP (y_e = 1 iff edge e is CUT):
  min_{y in {0,1}^E}  phi(y) = sum_{e in E} c_e y_e
  subject to          forall C in cycles(G), forall e in C:
                      y_e <= sum_{f in C \\ {e}} y_f`,
            algorithm:
`# Sign convention of edge cut cost c_e = -f_theta(x_e) in R:
# c_e < 0 : REWARD for cutting e (boundary evidence -> prefers y_e = 1)
# c_e > 0 : PENALTY for cutting e (affinity evidence -> prefers y_e = 0)
# phi(0) = 0 always (1 connected component, zero edges cut)`,
            pitfall:
                '0/1 Reversal vs Set Partitioning: in Multicut, y_e = 1 means CUT (distinct clusters)! Also |C cap M| != 1 does NOT mean even: cutting 3 edges of a 4-cycle is valid (3 components).'
        },
        {
            id: 'deep-backprop',
            short: 'NRL-03',
            title: 'Composite Nets & Harris',
            domain: 'nrl',
            layer: 1,
            x: 352,
            y: 208,
            courses: ['ML1 Lec 04', 'CV1 Lec 02-03'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/computer-vision/exercises/05---deep-learning/deep-learning-exercise-solutions',
            kernelPlain: 'Non-linear bilateral / structure tensor & DAG backprop',
            intuition:
                'Moves beyond linear separability and isotropic blur: bilateral filters preserve edges via intensity range kernels, Harris detects 2D corners via gradient covariance, and deep nets compose differentiable DAGs.',
            formula:
`Bilateral Weight & Reverse-Mode Adjoint:
  w(p, q) = g_sigma_s(||p - q||) * g_sigma_r(|f(p) - f(q)|)
  dL / d theta_l = (dL / dz_L) * prod_{k=L}^{l+1} (dz_k / dz_{k-1}) * (dz_l / d theta_l)`,
            algorithm:
`// Forward pass caches intermediate pre-activations z_l
// Backward pass propagates upstream sensitivities in O(1) extra pass over the DAG`,
            pitfall:
                'Composite neural objectives are non-convex (saddle points, symmetries, local minima), and bilateral filtering is NOT separable because the range weight depends dynamically on pixel differences.',
            projectLink: 'portfolio.html?project=comvis-26ws'
        },
        {
            id: 'local-tabu',
            short: 'SRC-02',
            title: 'SA & Tabu Memory',
            domain: 'src',
            layer: 1,
            x: 352,
            y: 290,
            courses: ['APSS Lec 02-03', 'ML1 Lec 02'],
            track: 'Theoretical CS & Symbolic AI',
            slug: 'tud-26ws/advanced-problem-solving-and-search/lectures/03---tabu-search/tabu-search-notes',
            kernelPlain: 'x <- argmax_{y in N*(x)} eval(y);  N*(x) = N(x)\\T U asp',
            intuition:
                'Escapes local optima when exact optimization is intractable: Simulated Annealing escapes probabilistically via temperature T, whereas Tabu Search forces deterministic exploration via recency-based move memory.',
            formula:
`Tabu Admissible Neighborhood & Best-Admissible Step:
  N*(x) = { y in N(x) | y notin T  or  aspiration(y) }
  x     <- argmax_{y in N*(x)} eval(y)   // accepts worsening moves!`,
            algorithm:
`# SAT Recency Memory M = (M(1), ..., M(n))
# M(i) stores iteration index when bit i was most recently flipped (records ACTION, not bit value)
# Move is tabu while (current_iter - M(i)) <= tenure, unless eval(y) > eval(best)`,
            pitfall:
                'Tabu Search is deterministic (given fixed tie-breaking) and MUST separately track current x vs. best-so-far because x deliberately steps to worse evaluations to escape basins.'
        },
        {
            id: 'twophase-commit',
            short: 'SYS-02',
            title: '2PC, 2PL & OCC',
            domain: 'sys',
            layer: 1,
            x: 352,
            y: 372,
            courses: ['DistSys Lec 04'],
            track: 'Systems Architecture',
            slug: 'tud-26ws/distributed-systems/lectures/04---distributed-transactions/distributed-transaction-notes',
            kernelPlain: '2PC (Atomicity, Blocking) + Strict 2PL / OCC (Isolation)',
            intuition:
                'Splitting microservice data along the z-axis breaks single-DBMS ACID. Open Group DTP coordinates distributed atomicity via 2PC (TX/XA) and concurrency via Strict 2PL or 3-phase Optimistic validation.',
            formula:
`DTP Interfaces & Protocols:
  AP <--TX (tx_begin, tx_commit)--> TM <--XA (xa_prepare, xa_commit)--> RM
  2PC Phase 1 (Voting): Prepare -> Ready | Abort
  2PC Phase 2 (Commit): all Ready => Commit; any Abort/timeout => Rollback`,
            algorithm:
`// OCC Phases: 1. Work (lock-free Read/Write sets) -> 2. Validate -> 3. Secure (2PC)
// Strict 2PL: acquire locks on demand; release ONLY at 2PC Phase 2 Commit (no cascading aborts)`,
            pitfall:
                '2PC solves Atomicity, NOT Isolation! Once a participant replies Ready, it enters a blocking uncertainty window and cannot release locks if the Coordinator crashes. Even 2PC + Strict 2PL leaves a cross-DB commit-instant isolation gap unless backed by synchronized clocks (e.g. Spanner TrueTime) or replaced by SAGAs for Long-Lived Transactions.'
        },
        {
            id: 'mackinlay-color',
            short: 'VIS-02',
            title: 'Mackinlay & L*u\'v\'',
            domain: 'vis',
            layer: 1,
            x: 352,
            y: 454,
            courses: ['DataVis Lec 03'],
            track: 'Visual Computing & ML (Supplement)',
            slug: 'tud-26ws/data-visualization/lectures/03---mapping-to-visual-variables/mapping-to-visual-variables',
            kernelPlain: 'Quant: Pos > Len > Angle > Area;  Equal-L* nominal hues',
            intuition:
                'Formalizes automatic visual channel selection by data scale (Quantitative, Ordinal, Nominal) and designs perceptually uniform L*u\'v\' palettes avoiding rainbow non-monotonic lightness artifacts.',
            formula:
`Mackinlay Effectiveness Top Rankings:
  Quantitative : 1. Position  > 2. Length        > 3. Angle / Slope > 4. Area
  Ordinal      : 1. Position  > 2. Density/Value > 3. Color Sat.    > 4. Hue
  Nominal      : 1. Position  > 2. Color Hue     > 3. Texture       > 4. Connection`,
            algorithm:
`// Nominal Palette Rule (5-8 categories max):
// Fix L* in L*u'v' space -> equal lightness prevents unintended ordinal ranking
// Rainbow scales fail quantitative tasks because luminance L* oscillates non-monotonically`,
            pitfall:
                'Equal physical luminance (cd/m^2) does NOT guarantee equal perceived brightness due to surround contrast illusions, and objects < 16-20 arcminutes suffer small-field color blindness.',
            projectLink: 'portfolio.html?project=datavis-a2'
        },

        /* ---------------- LAYER 2: INFERENCE SOLVERS & APPLIED ARCHITECTURES ---------------- */
        {
            id: 'object-recognition',
            short: 'OPT-04',
            title: 'SOR / MOR & Cubic QAP',
            domain: 'opt',
            layer: 2,
            x: 684,
            y: 44,
            courses: ['CV1 Lec 06', 'CV1 Ex 08'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/computer-vision/lectures/06---object-recognition/object-recognition-notes',
            kernelPlain: 'Partial QAP/CAP (clutter eps, scale ratio) + Multicut MOR',
            intuition:
                'Matches detected image points D to object template parts V under clutter and occlusion, upgrades pairwise distances to scale-invariant cubic length ratios, and couples node labels with multicuts for multi-instance recognition.',
            formula:
`SOR Feasible Matching & Scale-Invariant Cubic Cost:
  X_SOR = { x in {0,1}^(D x V) | forall v: sum_d x_{dv} <= 1  and  forall d: sum_v x_{dv} <= 1 }
  c''_{dd'd''hsp} = xi( ||r_d - r_{d'}|| / ||r_{d'} - r_{d''}|| - delta_{hs}/delta_{sp} )

MOR Joint Objective over (y, x) in Y_D x X_MOR:
  sum c_{dv} x_{dv} + sum c'_{dd'vw} x_{dv} x_{d'w} y_{dd'} + sum c''_{dd'vw} x_{dv} x_{d'w} (1 - y_{dd'})`,
            algorithm:
`# Binary switch y_{dd'} in MOR on complete graph (D, binom(D,2)):
# y_{dd'} = 1 (cut, distinct instances) -> pays c'
# y_{dd'} = 0 (joined, same instance)   -> pays c''`,
            pitfall:
                'In the explicit clutter bijection V_eps = V U {eps}, the at-most-once constraint MUST remain forall v in V (NOT V_eps!), otherwise at most one clutter point would be allowed across the entire image!'
        },
        {
            id: 'greedy-join-move',
            short: 'SRC-03',
            title: 'Greedy Join & Move',
            domain: 'src',
            layer: 2,
            x: 684,
            y: 126,
            courses: ['CV1 Lec 05', 'ML1 Lec 07-08'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/machine-learning/lectures/08---unsupervised---clustering/clustering-notes',
            kernelPlain: 'Delta phi_{BC} = -sum_{e in E(B,C)} c_e;  cut-node Pi*_{G_a}',
            intuition:
                'Tackles NP-hard Minimum Cost Multicut on large pixel grids in polynomial time by searching directly inside valid decompositions D_G (satisfying all exponentially many cycle inequalities automatically).',
            formula:
`Greedy Joining Cost Delta & Articulation-Safe Node Move:
  Delta phi_{BC}   = phi(join_{BC}[Pi]) - phi(Pi) = - sum_{b in B, c in C, {b,c} in E} c_e
  move_{aU}[Pi]    = (Pi \\ {U_a, U}) U {U U {a}} U Pi*_{G_a}`,
            algorithm:
`# 1. Init Pi_0 = {{v} | v in V} (n singletons); merge best neighboring {B,C} with Delta phi < 0 (<= n-1 steps)
# 2. Refine boundaries with greedy-moving: shift node a to neighbor U or new singleton U = empty
#    Pi*_{G_a} splits U_a \\ {a} into connected components if a was a cut/articulation node!`,
            pitfall:
                'Only NEIGHBORING components {B, C} in E_Pi may be joined (non-adjacent unions are disconnected), and merging {B,C} uncovers ALL edges between B and C as an atomic package deal.'
        },
        {
            id: 'attention-gpt2',
            short: 'NRL-04',
            title: 'Attention & GPT-2',
            domain: 'nrl',
            layer: 2,
            x: 684,
            y: 208,
            courses: ['ML1 Lec 05', 'ML1 Ex 06-07', 'CV1 Lec 03'],
            track: 'Visual Computing & ML',
            slug: 'tud-26ws/machine-learning/exercises/06---understanding-gpt-2/ml-exercise-6-—-understanding-gpt-2',
            kernelPlain: 'softmax(Q K^T / sqrt(d_k)) V;  Total = L(12d^2+13d)+(V+P)d',
            intuition:
                'Replaces fixed-kernel locality with input-dependent pairwise token routing across arbitrary context lengths, powering both Vision Transformers and autoregressive decoders (tiny-shakespeare, lego-moc-model).',
            formula:
`Pre-LayerNorm GPT-2 Parameter Derivation (row convention X in R^(n x d)):
  MultiHeadAttention : h * (3 d (d/h) + 3 (d/h)) + (d^2 + d) = 4 d^2 + 4 d  (indep. of h!)
  FFN (d -> 4d -> d) : (4 d^2 + 4 d) + (4 d^2 + d)           = 8 d^2 + 5 d
  2x LayerNorm       : 2 * (2 d)                             = 4 d
  Stack + Embeddings : L * (12 d^2 + 13 d) + V d + P d`,
            algorithm:
`# Scaled Dot-Product prevents softmax saturation when Var(q_i)=Var(k_i)=1 => Var(q.k)=d_k:
scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_k) + causal_mask
out    = torch.softmax(scores, dim=-1) @ V`,
            pitfall:
                'Head count h cancels out of MHA parameter count because h * (d/h) = d, and embeddings (Vd + Pd) are paid ONCE at input (with vocabulary weight-tying at output), never multiplied by layer count L.',
            projectLink: 'portfolio.html?project=tiny-shakespeare'
        },
        {
            id: 'ea-asp-csp',
            short: 'SRC-04',
            title: 'Evolutionary & ASP/CSP',
            domain: 'src',
            layer: 2,
            x: 684,
            y: 290,
            courses: ['APSS Lec 04-07', 'APSS Tut 04-08'],
            track: 'Theoretical CS & Symbolic AI',
            slug: 'tud-26ws/advanced-problem-solving-and-search/lectures/04---evolutionary-and-genetic-algorithms/evolutionary-algorithms-notes',
            kernelPlain: 'Variation (diversity) vs Selection (quality); Answer Sets',
            intuition:
                'Complements single-trajectory search with population-based Evolutionary Algorithms (recombining building blocks across distant basins) and declarative non-monotonic logic solving (Answer Set Programming & CSPs).',
            formula:
`EA Opposing Forces & Representation Rule:
  Variation (Recombination + Mutation) -> increases population diversity
  Selection (Parent + Survivor)        -> decreases diversity, raises fitness
  Decoding  (Genotype -> Phenotype)    -> must map uniquely (1 genotype -> 1 phenotype)`,
            algorithm:
`INITIALISE pop -> EVALUATE pop
while not terminated:
  parents   <- SELECT_PARENTS(pop)      # depends ONLY on fitness (representation-agnostic)
  offspring <- MUTATE(RECOMBINE(parents))
  EVALUATE(offspring)                   # mandatory before survivor replacement!
  pop       <- SELECT_SURVIVORS(pop, offspring)`,
            pitfall:
                'Selection operators depend purely on scalar fitness (reusable across binary/real/tree encodings), whereas variation operators are representation-specific. Moving EVALUATE after survivor selection breaks fitness replacement.'
        },
        {
            id: 'dns-indirection',
            short: 'SYS-03',
            title: 'Arch, RPC & DNS/DHCP',
            domain: 'sys',
            layer: 2,
            x: 684,
            y: 372,
            courses: ['DistSys Lec 02-03, 05'],
            track: 'Systems Architecture',
            slug: 'tud-26ws/distributed-systems/lectures/05---resource-discovery/resource-discovery-notes',
            kernelPlain: 'Low Coupling / High Cohesion;  DHCP DORA & DNS Hierarchy',
            intuition:
                'Decouples distributed callers from volatile physical IP locations by introducing runtime levels of indirection: subnet broadcast bootstrapping (DHCP) and hierarchical, cached global naming/directory resolution (DNS, LDAP).',
            formula:
`Discovery Indirection & DHCP 4-Step Handshake (DORA):
  1. DHCPDISCOVER (client subnet bcast) -> 2. DHCPOFFER (servers)
  3. DHCPREQUEST  (client subnet bcast!) -> 4. DHCPACK  (IP + DNS servers)`,
            algorithm:
`// Why is Step 3 (DHCPREQUEST) broadcast instead of unicast?
// It notifies ALL DHCP servers on the LAN which offer won, allowing unselected
// servers to immediately release their provisionally reserved IPs back to the pool.`,
            pitfall:
                'Distinguish Naming Services (name -> address, e.g. DNS) from Directory Services (attribute/predicate query -> matching resources, e.g. X.500/LDAP), and keep inter-module coupling low while keeping intra-module cohesion high.'
        },
        {
            id: 'multivariate-splom',
            short: 'VIS-03',
            title: 'Multivariate & Networks',
            domain: 'vis',
            layer: 2,
            x: 684,
            y: 454,
            courses: ['DataVis Lec 04-06', 'DataVis Ex 02-03'],
            track: 'Visual Computing & ML (Supplement)',
            slug: 'tud-26ws/data-visualization/exercises/02---multivariate-data/ex2-notes',
            kernelPlain: 'SPLOM = n(n-1)/2 pairs;  Node-Link DAG vs Adjacency Matrix',
            intuition:
                'Projects high-dimensional tables and relational graphs onto 2D screens without overplotting overload by combining multi-channel scatterplots, SPLOMs, parallel coordinates, and dual node-link / adjacency-matrix views.',
            formula:
`Pairwise Projections & Network Trade-Off:
  Unique non-trivial SPLOM plots for n attributes = n(n - 1) / 2
  Node-Link Diagram : fast multi-hop path tracing; suffers edge crossings at high density
  Adjacency Matrix  : zero edge crossings, O(1) lookup; harder multi-hop path tracing`,
            algorithm:
`// Applied directly on this page (vault.graph):
// View 1: Layered Node-Link DAG for prerequisite & cross-course path tracing
// View 2: 18x18 Adjacency Matrix for crossing-free edge density lookup
// View 3: Sortable specification table for keyboard & screen-reader precision`,
            pitfall:
                'A full n x n SPLOM contains n diagonal self-plots and two transposed copies of each pair — only n(n-1)/2 panels carry distinct bivariate projections.',
            projectLink: 'portfolio.html?project=datavis-a2'
        }
    ];

    /* 24 Directed Conceptual Edges (prereq = solid, transfer = dashed) */
    const EDGES = [
        { from: 'lp-duality', to: 'set-partitioning', type: 'prereq', note: 'ILP formulation of equivalence transitivity' },
        { from: 'lp-duality', to: 'multicut-cycles', type: 'prereq', note: 'ILP cycle inequalities & LP cutting-plane relaxation' },
        { from: 'set-partitioning', to: 'multicut-cycles', type: 'prereq', note: 'Complete-graph reduction & 0/1 cut-join reversal' },
        { from: 'multicut-cycles', to: 'object-recognition', type: 'prereq', note: 'MOR reuses multicut Y_D to partition object instances' },
        { from: 'multicut-cycles', to: 'greedy-join-move', type: 'prereq', note: 'NP-hard multicut solved via local moves in D_G' },

        { from: 'image-operators', to: 'deep-backprop', type: 'prereq', note: 'Linear convolution -> bilateral, Harris & CNN layers' },
        { from: 'linear-logreg', to: 'deep-backprop', type: 'prereq', note: 'Single linear decision boundary -> composite networks' },
        { from: 'deep-backprop', to: 'attention-gpt2', type: 'prereq', note: 'Residual backprop + LayerNorm -> Pre-LN Transformers' },

        { from: 'informed-astar', to: 'local-tabu', type: 'prereq', note: 'State-space search -> single-trajectory neighborhood search' },
        { from: 'local-tabu', to: 'ea-asp-csp', type: 'prereq', note: 'Single-solution limits -> population EAs & declarative ASP' },

        { from: 'cap-dependability', to: 'twophase-commit', type: 'prereq', note: 'Crash-recovery & partition models -> 2PC/2PL trade-offs' },
        { from: 'cap-dependability', to: 'dns-indirection', type: 'prereq', note: 'Scalability & availability -> caching & naming indirection' },

        { from: 'perception-bertin', to: 'mackinlay-color', type: 'prereq', note: 'Retinal properties -> Mackinlay channel effectiveness' },
        { from: 'mackinlay-color', to: 'multivariate-splom', type: 'prereq', note: 'Ranked channels -> 4D D3 scatterplots & SPLOMs' },

        /* Cross-Course Mathematical & Systems Transfers */
        { from: 'linear-logreg', to: 'set-partitioning', type: 'transfer', note: 'P(Z|Y) cancels in training -> decouples to convex LogReg' },
        { from: 'linear-logreg', to: 'multicut-cycles', type: 'transfer', note: 'Edge cut costs c_e = -f_theta(x_e) trained via LogReg' },
        { from: 'local-tabu', to: 'greedy-join-move', type: 'transfer', note: 'Local search metaheuristics applied to graph decompositions' },
        { from: 'informed-astar', to: 'object-recognition', type: 'transfer', note: 'Branch-and-bound search for SOR partial QAP' },
        { from: 'lp-duality', to: 'twophase-commit', type: 'transfer', note: 'Global invariants across decoupled local subsystems' },
        { from: 'twophase-commit', to: 'dns-indirection', type: 'transfer', note: 'DTP TX/XA middleware & RPC directory binding' },
        { from: 'image-operators', to: 'perception-bertin', type: 'transfer', note: 'Gamma, physical luminance vs. perceived lightness' },
        { from: 'multicut-cycles', to: 'multivariate-splom', type: 'transfer', note: 'Graph clustering & relational network visualization' },
        { from: 'attention-gpt2', to: 'ea-asp-csp', type: 'transfer', note: 'Constrained autoregressive decoding over discrete grammars' },
        { from: 'mackinlay-color', to: 'multicut-cycles', type: 'transfer', note: 'Perceptually distinct partition & boundary encoding' }
    ];

    window.VAULT_NODES = NODES;
    window.VAULT_EDGES = EDGES;

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function initVaultApp() {
        const svgEl = document.getElementById('vault-dag-svg');
        const matrixWrap = document.getElementById('vault-matrix-view');
        const tableWrap = document.getElementById('vault-table-view');
        const dagWrap = document.getElementById('vault-dag-view');
        const inspectorEl = document.getElementById('vault-inspector-body');
        if (!svgEl || !inspectorEl) return;

        let selectedId = 'multicut-cycles';
        let activeDomain = 'all';
        let activeView = 'dag';
        let zoomScale = 1;
        let sortCol = 'short';
        let sortAsc = true;

        const params = new URLSearchParams(window.location.search);
        const qNode = params.get('node');
        if (qNode && NODES.some((n) => n.id === qNode)) {
            selectedId = qNode;
        }

        const NODE_W = 198;
        const NODE_H = 56;

        function getNode(id) {
            return NODES.find((n) => n.id === id);
        }

        function isVisibleDomain(node) {
            return activeDomain === 'all' || node.domain === activeDomain;
        }

        function getNeighbors(nodeId) {
            const upstream = [];
            const downstream = [];
            EDGES.forEach((e) => {
                if (e.to === nodeId) upstream.push(e);
                if (e.from === nodeId) downstream.push(e);
            });
            return { upstream, downstream };
        }

        /* ---------------- 1. RENDER INTERACTIVE SVG DAG ---------------- */
        function renderDag() {
            const ns = 'http://www.w3.org/2000/svg';
            svgEl.innerHTML = '';
            svgEl.style.transform = `scale(${zoomScale})`;
            svgEl.style.transformOrigin = 'top left';

            const defs = document.createElementNS(ns, 'defs');
            defs.innerHTML = `
                <marker id="arrow-default" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--border-strong)"/>
                </marker>
                <marker id="arrow-active" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)"/>
                </marker>
            `;
            svgEl.appendChild(defs);

            /* Architectural Layer Headers & Guides */
            const layerSpecs = [
                { x: 20, label: 'LAYER 0 // FOUNDATIONS & MATH' },
                { x: 352, label: 'LAYER 1 // CORE MODELS & PROTOCOLS' },
                { x: 684, label: 'LAYER 2 // SOLVERS & SYSTEMS' }
            ];

            layerSpecs.forEach((ls, idx) => {
                const txt = document.createElementNS(ns, 'text');
                txt.setAttribute('x', String(ls.x));
                txt.setAttribute('y', '24');
                txt.setAttribute('class', 'graph-layer-label');
                txt.textContent = ls.label;
                svgEl.appendChild(txt);

                if (idx > 0) {
                    const gx = ls.x - 62;
                    const line = document.createElementNS(ns, 'line');
                    line.setAttribute('x1', String(gx));
                    line.setAttribute('y1', '14');
                    line.setAttribute('x2', String(gx));
                    line.setAttribute('y2', '524');
                    line.setAttribute('class', 'graph-layer-guide');
                    svgEl.appendChild(line);
                }
            });

            const connectedIds = new Set([selectedId]);
            EDGES.forEach((e) => {
                if (e.from === selectedId) connectedIds.add(e.to);
                if (e.to === selectedId) connectedIds.add(e.from);
            });

            /* Draw Bezier Edges */
            const edgeGroup = document.createElementNS(ns, 'g');
            EDGES.forEach((e) => {
                const src = getNode(e.from);
                const dst = getNode(e.to);
                if (!src || !dst) return;

                let x1 = src.x + NODE_W;
                let y1 = src.y + NODE_H / 2;
                let x2 = dst.x;
                let y2 = dst.y + NODE_H / 2;
                let dPath = '';

                if (src.layer === dst.layer) {
                    /* Intra-layer vertical arc on right side of column */
                    x1 = src.x + NODE_W;
                    x2 = dst.x + NODE_W;
                    const bulge = src.x + NODE_W + 34;
                    dPath = `M ${x1} ${y1} C ${bulge} ${y1}, ${bulge} ${y2}, ${x2} ${y2}`;
                } else {
                    const dx = Math.max(50, (x2 - x1) * 0.5);
                    dPath = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
                }

                const isIncident = e.from === selectedId || e.to === selectedId;
                const domainVisible = isVisibleDomain(src) || isVisibleDomain(dst);

                const path = document.createElementNS(ns, 'path');
                path.setAttribute('d', dPath);
                let cls = 'graph-edge' + (e.type === 'transfer' ? ' graph-edge--transfer' : '');
                if (isIncident) {
                    cls += ' is-highlighted';
                    path.setAttribute('marker-end', 'url(#arrow-active)');
                } else {
                    cls += (!domainVisible || selectedId) ? ' is-dimmed' : '';
                    path.setAttribute('marker-end', 'url(#arrow-default)');
                }
                path.setAttribute('class', cls);

                const title = document.createElementNS(ns, 'title');
                title.textContent = `${src.short} -> ${dst.short} (${e.type}): ${e.note}`;
                path.appendChild(title);
                edgeGroup.appendChild(path);
            });
            svgEl.appendChild(edgeGroup);

            /* Draw Nodes */
            const nodeGroup = document.createElementNS(ns, 'g');
            NODES.forEach((n) => {
                const dom = DOMAINS[n.domain];
                const g = document.createElementNS(ns, 'g');
                const isSel = n.id === selectedId;
                const isConn = connectedIds.has(n.id);
                const matchesDomain = isVisibleDomain(n);

                let cls = 'graph-node';
                if (isSel) cls += ' is-selected';
                if ((activeDomain !== 'all' && !matchesDomain) || (activeDomain === 'all' && !isConn)) {
                    cls += ' is-dimmed';
                }
                g.setAttribute('class', cls);
                g.setAttribute('transform', `translate(${n.x}, ${n.y})`);
                g.setAttribute('tabindex', '0');
                g.setAttribute('role', 'button');
                g.setAttribute('aria-pressed', String(isSel));
                g.setAttribute('aria-label', `${n.short} ${n.title} (${n.courses.join(', ')})`);

                const rect = document.createElementNS(ns, 'rect');
                rect.setAttribute('width', String(NODE_W));
                rect.setAttribute('height', String(NODE_H));
                rect.setAttribute('rx', '3');
                rect.setAttribute('class', 'graph-node__box');
                rect.setAttribute('stroke', isSel ? 'var(--accent)' : dom.color);
                g.appendChild(rect);

                /* Left Accent Strip */
                const strip = document.createElementNS(ns, 'rect');
                strip.setAttribute('x', '0');
                strip.setAttribute('y', '0');
                strip.setAttribute('width', '4');
                strip.setAttribute('height', String(NODE_H));
                strip.setAttribute('rx', '2');
                strip.setAttribute('fill', dom.color);
                g.appendChild(strip);

                /* Non-color geometric glyph per domain (Bertin shape variable) */
                const glyph = createDomainGlyph(ns, dom.shape, dom.color);
                g.appendChild(glyph);

                const codeTxt = document.createElementNS(ns, 'text');
                codeTxt.setAttribute('x', '24');
                codeTxt.setAttribute('y', '16');
                codeTxt.setAttribute('class', 'graph-node__code');
                codeTxt.setAttribute('fill', dom.color);
                const rawTag = `${n.short} · ${n.courses[0]}`;
                codeTxt.textContent = rawTag.length > 26 ? rawTag.slice(0, 25) + '…' : rawTag;
                g.appendChild(codeTxt);

                const titleTxt = document.createElementNS(ns, 'text');
                titleTxt.setAttribute('x', '12');
                titleTxt.setAttribute('y', '33');
                titleTxt.setAttribute('class', 'graph-node__title');
                titleTxt.textContent = n.title;
                g.appendChild(titleTxt);

                const subTxt = document.createElementNS(ns, 'text');
                subTxt.setAttribute('x', '12');
                subTxt.setAttribute('y', '47');
                subTxt.setAttribute('class', 'graph-node__course');
                const shortKernel = n.kernelPlain.length > 26 ? n.kernelPlain.slice(0, 25) + '…' : n.kernelPlain;
                subTxt.textContent = shortKernel;
                g.appendChild(subTxt);

                g.addEventListener('click', () => selectNode(n.id));
                g.addEventListener('keydown', (ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                        ev.preventDefault();
                        selectNode(n.id);
                    }
                });

                nodeGroup.appendChild(g);
            });
            svgEl.appendChild(nodeGroup);
        }

        function createDomainGlyph(ns, shape, color) {
            if (shape === 'circle') {
                const c = document.createElementNS(ns, 'circle');
                c.setAttribute('cx', '14');
                c.setAttribute('cy', '12.5');
                c.setAttribute('r', '3.6');
                c.setAttribute('fill', color);
                return c;
            }
            if (shape === 'diamond') {
                const p = document.createElementNS(ns, 'polygon');
                p.setAttribute('points', '14,8 18,12.5 14,17 10,12.5');
                p.setAttribute('fill', color);
                return p;
            }
            if (shape === 'triangle') {
                const p = document.createElementNS(ns, 'polygon');
                p.setAttribute('points', '14,8.5 18,16 10,16');
                p.setAttribute('fill', color);
                return p;
            }
            if (shape === 'bar') {
                const r = document.createElementNS(ns, 'rect');
                r.setAttribute('x', '10.5');
                r.setAttribute('y', '10');
                r.setAttribute('width', '7');
                r.setAttribute('height', '4.5');
                r.setAttribute('fill', color);
                return r;
            }
            const r = document.createElementNS(ns, 'rect');
            r.setAttribute('x', '10.5');
            r.setAttribute('y', '9');
            r.setAttribute('width', '6.8');
            r.setAttribute('height', '6.8');
            r.setAttribute('fill', color);
            return r;
        }

        /* ---------------- 2. RENDER 18x18 ADJACENCY MATRIX ---------------- */
        function renderMatrix() {
            const container = document.getElementById('vault-matrix-container');
            if (!container) return;

            const visibleNodes = NODES.filter(isVisibleDomain);
            const edgeMap = new Map();
            EDGES.forEach((e) => edgeMap.set(`${e.from}->${e.to}`, e));

            let html = '<table class="adj-matrix" aria-label="Concept dependency adjacency matrix"><thead><tr><th class="row-hdr">FROM \\ TO</th>';
            visibleNodes.forEach((col) => {
                html += `<th class="col-hdr" scope="col" title="${escapeHtml(col.title)}">${escapeHtml(col.short)}</th>`;
            });
            html += '</tr></thead><tbody>';

            visibleNodes.forEach((row) => {
                html += `<tr><th class="row-hdr" scope="row"><button type="button" class="mono" style="color:${row.id === selectedId ? 'var(--accent)' : 'inherit'};font-weight:${row.id === selectedId ? '700' : '500'};" data-select-node="${escapeHtml(row.id)}">${escapeHtml(row.short)} ${escapeHtml(row.title)}</button></th>`;
                visibleNodes.forEach((col) => {
                    const edge = edgeMap.get(`${row.id}->${col.id}`);
                    if (edge) {
                        const sym = edge.type === 'prereq' ? 'P' : 'T';
                        const cellCls = edge.type === 'prereq' ? 'adj-cell adj-cell--prereq' : 'adj-cell adj-cell--transfer';
                        const isSel = row.id === selectedId || col.id === selectedId ? ' is-selected' : '';
                        html += `<td class="${cellCls}${isSel}"><button type="button" data-select-node="${escapeHtml(col.id)}" title="${escapeHtml(row.short)} -> ${escapeHtml(col.short)} (${escapeHtml(edge.type)}): ${escapeHtml(edge.note)}" aria-label="${escapeHtml(row.title)} to ${escapeHtml(col.title)}: ${escapeHtml(edge.note)}">${sym}</button></td>`;
                    } else if (row.id === col.id) {
                        html += '<td class="adj-cell" style="background:var(--bg-elevated);color:var(--fg-muted);">&middot;</td>';
                    } else {
                        html += '<td class="adj-cell"></td>';
                    }
                });
                html += '</tr>';
            });
            html += '</tbody></table>';
            container.innerHTML = html;

            container.querySelectorAll('[data-select-node]').forEach((btn) => {
                btn.addEventListener('click', () => selectNode(btn.dataset.selectNode));
            });
        }

        /* ---------------- 3. RENDER SORTABLE ACCESSIBLE TABLE ---------------- */
        function renderTable() {
            const tbody = document.getElementById('vault-table-tbody');
            if (!tbody) return;

            const list = NODES.filter(isVisibleDomain).slice().sort((a, b) => {
                let va = '';
                let vb = '';
                if (sortCol === 'short') { va = a.short; vb = b.short; }
                else if (sortCol === 'title') { va = a.title; vb = b.title; }
                else if (sortCol === 'course') { va = a.courses.join(' '); vb = b.courses.join(' '); }
                else if (sortCol === 'layer') { va = String(a.layer); vb = String(b.layer); }
                const cmp = va.localeCompare(vb);
                return sortAsc ? cmp : -cmp;
            });

            tbody.innerHTML = '';
            list.forEach((n) => {
                const dom = DOMAINS[n.domain];
                const { upstream, downstream } = getNeighbors(n.id);
                const tr = document.createElement('tr');
                tr.className = 'selectable-row' + (n.id === selectedId ? ' is-selected' : '');
                tr.tabIndex = 0;
                tr.innerHTML = `
                    <td class="mono"><span class="tag ${dom.tagClass}">${escapeHtml(n.short)}</span></td>
                    <td class="mono" style="font-weight:600;">${escapeHtml(n.title)}</td>
                    <td class="mono" style="font-size:0.77rem;color:var(--fg-secondary);">${escapeHtml(n.courses.join(' · '))}</td>
                    <td class="mono" style="font-size:0.76rem;color:var(--fg-secondary);">${escapeHtml(n.kernelPlain)}</td>
                    <td class="mono" style="font-size:0.75rem;color:var(--fg-muted);">L${n.layer} · ${upstream.length} in / ${downstream.length} out</td>
                `;
                tr.addEventListener('click', () => selectNode(n.id));
                tr.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectNode(n.id);
                    }
                });
                tbody.appendChild(tr);
            });
        }

        /* ---------------- 4. RENDER DEEP MATH & CODE INSPECTOR ---------------- */
        function renderInspector() {
            const node = getNode(selectedId) || NODES[0];
            const dom = DOMAINS[node.domain];
            const { upstream, downstream } = getNeighbors(node.id);
            const noteUrl = QUARTZ_BASE + node.slug;

            const upHtml = upstream.length
                ? upstream.map((e) => {
                      const src = getNode(e.from);
                      return `<button type="button" class="tag ${DOMAINS[src.domain].tagClass}" data-jump-node="${escapeHtml(src.id)}" title="${escapeHtml(e.note)}">&larr; ${escapeHtml(src.short)} ${escapeHtml(src.title)}</button>`;
                  }).join('')
                : '<span class="mono" style="font-size:0.75rem;color:var(--fg-muted);">Root mathematical/system foundation</span>';

            const downHtml = downstream.length
                ? downstream.map((e) => {
                      const dst = getNode(e.to);
                      return `<button type="button" class="tag ${DOMAINS[dst.domain].tagClass}" data-jump-node="${escapeHtml(dst.id)}" title="${escapeHtml(e.note)}">${escapeHtml(dst.short)} ${escapeHtml(dst.title)} &rarr;</button>`;
                  }).join('')
                : '<span class="mono" style="font-size:0.75rem;color:var(--fg-muted);">Terminal applied solver / architecture</span>';

            const projBtn = node.projectLink
                ? `<a href="${escapeHtml(node.projectLink)}" class="btn btn--ghost btn--sm">Inspect Applied Project &rarr;</a>`
                : '';

            inspectorEl.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                    <span class="tag ${dom.tagClass}">${escapeHtml(node.short)} :: ${escapeHtml(dom.name)}</span>
                    <span class="mono" style="font-size:0.73rem;color:var(--fg-muted);">Layer ${node.layer}</span>
                </div>

                <h2 class="mono" style="font-size:1.18rem;margin:10px 0 4px;">${escapeHtml(node.title)}</h2>
                <div class="mono" style="font-size:0.76rem;color:var(--accent);margin-bottom:10px;">
                    ${escapeHtml(node.courses.join(' + '))} &middot; ${escapeHtml(node.track)}
                </div>

                <p style="font-size:0.9rem;color:var(--fg-secondary);">${escapeHtml(node.intuition)}</p>

                <div class="btn-row" style="margin-top:12px;">
                    <a href="${escapeHtml(noteUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Open Full Vault Note &#8599;</a>
                    ${projBtn}
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Formal Mathematical / Protocol Kernel</div>
                    <pre class="inspector-code"><code>${escapeHtml(node.formula)}</code></pre>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Mechanism &amp; Implementation Trace</div>
                    <pre class="inspector-code"><code>${escapeHtml(node.algorithm)}</code></pre>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Vault Exam &amp; Design Pitfall (_Watch out:_)</div>
                    <div class="pitfall-box">${escapeHtml(node.pitfall)}</div>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Upstream Prerequisites (${upstream.length})</div>
                    <div class="tag-list">${upHtml}</div>
                </div>

                <div class="inspector-section">
                    <div class="inspector-label">Downstream Derivations &amp; Transfers (${downstream.length})</div>
                    <div class="tag-list">${downHtml}</div>
                </div>
            `;

            inspectorEl.querySelectorAll('[data-jump-node]').forEach((btn) => {
                btn.addEventListener('click', () => selectNode(btn.dataset.jumpNode));
            });
        }

        function selectNode(id) {
            if (!getNode(id)) return;
            selectedId = id;
            renderAll();
        }

        function setView(view) {
            activeView = view;
            document.querySelectorAll('[data-vault-view]').forEach((b) => {
                b.setAttribute('aria-pressed', String(b.dataset.vaultView === view));
            });
            if (dagWrap) dagWrap.hidden = view !== 'dag';
            if (matrixWrap) matrixWrap.hidden = view !== 'matrix';
            if (tableWrap) tableWrap.hidden = view !== 'table';
            renderAll();
        }

        function renderAll() {
            if (activeView === 'dag') renderDag();
            else if (activeView === 'matrix') renderMatrix();
            else renderTable();
            renderInspector();
        }

        /* Bind Domain Filters */
        document.querySelectorAll('[data-vault-domain]').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeDomain = btn.dataset.vaultDomain;
                document.querySelectorAll('[data-vault-domain]').forEach((b) => {
                    b.setAttribute('aria-pressed', String(b === btn));
                });
                const visible = NODES.filter(isVisibleDomain);
                if (visible.length && !visible.some((n) => n.id === selectedId)) {
                    selectedId = visible[0].id;
                }
                renderAll();
            });
        });

        /* Bind View Modes */
        document.querySelectorAll('[data-vault-view]').forEach((btn) => {
            btn.addEventListener('click', () => setView(btn.dataset.vaultView));
        });

        /* Bind Accessible Non-Drag Graph Controls (Zoom + Prev/Next Node Step) */
        document.getElementById('dag-zoom-in')?.addEventListener('click', () => {
            zoomScale = Math.min(1.35, +(zoomScale + 0.12).toFixed(2));
            renderDag();
        });
        document.getElementById('dag-zoom-out')?.addEventListener('click', () => {
            zoomScale = Math.max(0.8, +(zoomScale - 0.12).toFixed(2));
            renderDag();
        });
        document.getElementById('dag-zoom-reset')?.addEventListener('click', () => {
            zoomScale = 1;
            activeDomain = 'all';
            document.querySelectorAll('[data-vault-domain]').forEach((b) => {
                b.setAttribute('aria-pressed', String(b.dataset.vaultDomain === 'all'));
            });
            renderAll();
        });
        document.getElementById('dag-prev-node')?.addEventListener('click', () => {
            const visible = NODES.filter(isVisibleDomain);
            const idx = visible.findIndex((n) => n.id === selectedId);
            const prev = visible[(idx - 1 + visible.length) % visible.length];
            if (prev) selectNode(prev.id);
        });
        document.getElementById('dag-next-node')?.addEventListener('click', () => {
            const visible = NODES.filter(isVisibleDomain);
            const idx = visible.findIndex((n) => n.id === selectedId);
            const next = visible[(idx + 1) % visible.length];
            if (next) selectNode(next.id);
        });

        /* Bind Sortable Table Headers */
        document.querySelectorAll('[data-vault-sort]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const col = btn.dataset.vaultSort;
                if (sortCol === col) sortAsc = !sortAsc;
                else { sortCol = col; sortAsc = true; }
                document.querySelectorAll('th[data-sort-th]').forEach((th) => {
                    if (th.dataset.sortTh === col) {
                        th.setAttribute('aria-sort', sortAsc ? 'ascending' : 'descending');
                    } else {
                        th.setAttribute('aria-sort', 'none');
                    }
                });
                renderTable();
            });
        });

        renderAll();
    }

    document.addEventListener('DOMContentLoaded', initVaultApp);
})();
