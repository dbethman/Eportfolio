export type ProjectCategory =
  | 'All'
  | 'Aerospace & Structures'
  | 'Astrodynamics & Simulation'
  | 'Mechanical & Hardware';

export type SchematicType =
  | 'naca-structure'
  | 'airfoil-testing'
  | 'alternator-diagnostics'
  | 'coilover-brakes'
  | 'fm-modulator';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  origin: 'School Project' | 'Personal Project';
  term: string;
  location: string;
  teamContext: string;
  summary: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  highlights: string[];
  workSections?: {title: string; schematic?: SchematicType}[];
  tools: string[];
  schematic?: SchematicType;
  featured?: boolean;
  coverImagePath?: string;
  coverStyle?: 'plot' | 'photo';
  galleryTabLabel?: string;
  reportPdfPath?: string;
  reportLabel?: string;
  comparisonPhotos?: {
    before: {
      label: string;
      caption: string;
      imagePath: string;
      objectPosition?: string;
    };
    after: {
      label: string;
      caption: string;
      imagePath: string;
      objectPosition?: string;
    };
  };
  galleryFigures?: {
    title: string;
    caption: string;
    imagePath: string;
    surface?: 'light' | 'dark';
  }[];
}

export interface ResearchModule {
  id: string;
  index: string;
  title: string;
  focus: string;
  methods: string[];
  details: string[];
  parameters: {label: string; value: string}[];
  repoName?: string;
  repoUrl?: string;
}

export interface ResearchRepository {
  id: string;
  repoName: string;
  title: string;
  url: string;
  summary: string;
  keyFiles: string[];
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Research' | 'Engineering Team' | 'Industry';
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface ResearchFigure {
  id: string;
  figureNumber: string;
  transferResult?: boolean;
  title: string;
  subtitle: string;
  imagePath: string;
  metrics: string[];
  description: string;
  repoName?: string;
  repoUrl?: string;
}

export interface CourseworkItem {
  code: string;
  title: string;
  credits: string;
  term: string;
  group: 'Completed Core' | 'Spring 2027' | 'Senior Sequence';
  discipline: 'Aerospace & ME' | 'Math & Science' | 'Honors & Gen Ed';
  status: 'Completed' | 'In Progress' | 'Preregistered' | 'Planned';
  highlight?: string;
}


export const ASRL_FIGURES: ResearchFigure[] = [
  {
    id: 'planar-families',
    figureNumber: 'Figure 01',
    title: 'L1–L3 Planar Lyapunov Orbit Families',
    subtitle: 'Generated with a single Pseudo-Arclength Continuation solver',
    imagePath: '/assets/asrl_plots/fig_01_planar_families.png',
    metrics: ['L1, L2 & L3 Families', 'Pseudo-Arclength Continuation', 'Earth–Moon CR3BP'],
    description:
      'Three contiguous planar Lyapunov orbit families about Earth–Moon L1, L2, and L3 generated from a unified pseudo-arclength continuation algorithm.',
    repoName: 'CR3BP-Orbital-Family-Generator',
    repoUrl: 'https://github.com/dbethman/CR3BP-Orbital-Family-Generator',
  },
  {
    id: 'halo-l1-l2',
    figureNumber: 'Figure 02',
    title: 'L1 & L2 3D Halo Orbit Families',
    subtitle: 'Out-of-plane periodic families curving toward the lunar surface',
    imagePath: '/assets/asrl_plots/fig_02_halo_l1_l2.png',
    metrics: ['3D Halo Families', 'L1 & L2 Bifurcation', 'Earth–Moon Rotating Frame'],
    description:
      'Three-dimensional L1 (left) and L2 (right) Halo orbit families demonstrating out-of-plane Z-excursion growth approaching Near-Rectilinear Halo regimes.',
    repoName: 'CR3BP-Orbital-Family-Generator',
    repoUrl: 'https://github.com/dbethman/CR3BP-Orbital-Family-Generator',
  },
  {
    id: 'halo-l3',
    figureNumber: 'Figure 03',
    title: 'L3 3D Halo Orbit Family',
    subtitle: 'Full cislunar out-of-plane continuation across Z up to 1.6 DU',
    imagePath: '/assets/asrl_plots/fig_03_halo_l3.png',
    metrics: ['L3 3D Halo', 'Z up to 1.6 DU', 'Primary & Secondary Reference'],
    description:
      'Large-amplitude 3D Halo family emanating from the collinear L3 Lagrange point opposite the Moon across the Earth–Moon rotating frame.',
    repoName: 'CR3BP-Orbital-Family-Generator',
    repoUrl: 'https://github.com/dbethman/CR3BP-Orbital-Family-Generator',
  },
  {
    id: 'manifolds-system',
    figureNumber: 'Figure 04',
    title: '2D CR3BP Invariant Manifolds (System View)',
    subtitle: 'ASSET-generated stable (blue) and unstable (red) manifold tubes',
    imagePath: '/assets/asrl_plots/fig_04_manifolds_system.png',
    metrics: ['ASSET Script', 'Stable & Unstable Tubes', 'Earth–Moon Cislunar Space'],
    description:
      'Global Earth–Moon rotating-frame visualization of stable and unstable invariant manifold trajectories propagated with an ASSET Python script.',
    repoName: 'Invariant_Manifold_and_Poincare_Section_Generation',
    repoUrl: 'https://github.com/dbethman/Invariant_Manifold_and_Poincare_Section_Generation',
  },
  {
    id: 'manifolds-poincare',
    figureNumber: 'Figure 05',
    title: 'Poincaré Section & Moon-Focused Manifolds',
    subtitle: 'Far-side lunar y = 0 crossings with 1,700 km lunar radius filter',
    imagePath: '/assets/asrl_plots/fig_05_manifolds_poincare.png',
    metrics: ['Δx = 24.0207 km', 'Δvx = 0.7493 m/s', '1,700 km Lunar Cutoff'],
    description:
      'Poincaré section on the far side of the Moon (y = 0) isolating minimum phase-space separation between manifold branches while filtering trajectories inside ~1,700 km of the Moon.',
    repoName: 'Invariant_Manifold_and_Poincare_Section_Generation',
    repoUrl: 'https://github.com/dbethman/Invariant_Manifold_and_Poincare_Section_Generation',
  },
  {
    id: 'l1-l2-transfer',
    figureNumber: 'Figure 06',
    title: 'Unstable L1 to Stable L2 Planar Transfer',
    subtitle: 'Heteroclinic manifold connection via far-side Poincaré matching',
    imagePath: '/assets/asrl_plots/fig_06_l1_l2_transfer.png',
    metrics: ['Δx = 348.3812 km', 'Δspeed = 0.0961 m/s', 'L1 → L2 Transfer'],
    description:
      'Closest manifold intersection linking an L1 periodic orbit unstable manifold to an L2 periodic orbit stable manifold, verified on the far-side Poincaré section.',
    repoName: 'Invariant_Manifold_and_Poincare_Section_Generation',
    repoUrl: 'https://github.com/dbethman/Invariant_Manifold_and_Poincare_Section_Generation',
  },
  {
    id: 'manifold-match',
    figureNumber: 'Figure 07',
    transferResult: true,
    title: 'L1 and L2 Manifold Match',
    subtitle: 'Departure and arrival paths before thrust optimization',
    imagePath: '/assets/asrl_plots/fig_07_manifolds.webp',
    metrics: ['Red: L1 unstable', 'Blue: L2 stable'],
    description: 'The solid black orbit surrounds L1 and the dashed orbit surrounds L2. The two colored arcs approach the same section to the right of the Moon. Their apparent overlap in position does not establish a velocity match.',
  },
  {
    id: 'optimized-transfer',
    figureNumber: 'Figure 08',
    transferResult: true,
    title: 'Optimized L1–L2 Transfer',
    subtitle: 'Low-thrust connector in red, ballistic coast in blue',
    imagePath: '/assets/asrl_plots/fig_07_transfer.webp',
    metrics: ['Δv = 5.2996 m/s', 'Transfer: 21.4165 days'],
    description: 'The spacecraft follows the red path around the Moon under low thrust. At the red–blue junction, the engine shuts off and the spacecraft coasts toward the L2 orbit. Both axes use nondimensional coordinates.',
  },
  {
    id: 'transfer-throttle',
    figureNumber: 'Figure 09',
    transferResult: true,
    title: 'L1–L2 Thrust History',
    subtitle: 'Throttle setting over the full transfer',
    imagePath: '/assets/asrl_plots/fig_08_thrust.webp',
    metrics: ['Powered: 11.8580 days', 'Coast: 9.5585 days'],
    description: 'Throttle peaks near days 7.3 and 11.4. The larger peak reaches about 0.37% of full throttle. When the red connector ends, throttle drops to zero for the remaining 9.56 days.',
  },
];

export const RESEARCH_REPOS: ResearchRepository[] = [
  {
    id: 'cr3bp-orbital-family-generator',
    repoName: 'CR3BP-Orbital-Family-Generator',
    title: 'CR3BP Orbital Family Continuation & 3D Visualization',
    url: 'https://github.com/dbethman/CR3BP-Orbital-Family-Generator',
    summary:
      'Python framework generating full Earth–Moon L1–L3 Planar Lyapunov and 3D Halo orbit families via Pseudo-Arclength Continuation (PAC) powered by ASSET (asset_asrl).',
    keyFiles: [
      'PAC_Utilities.py',
      'L1–L3 Halo & Planar Scripts',
      'Plotter.py',
    ],
    highlights: [
      'Architected the core FamilySolver class in PAC_Utilities.py combining shooting and adaptive Pseudo-Arclength Continuation (dS step scaling) across high-gradient gravity fields.',
      'Implemented retry loops, gentle step-scaling, and real-time 3D surface-impact detection against Earth and Moon radii to halt continuation safely.',
      'Serialized converged orbit families (.pkl) for 3D rendering with Earth, Moon, L1–L3 markers, and closest-approach telemetry.',
    ],
    stack: ['Python', 'ASSET (asset_asrl)', 'NumPy', 'SciPy', 'Matplotlib'],
  },
  {
    id: 'invariant-manifold-poincare',
    repoName: 'Invariant_Manifold_and_Poincare_Section_Generation',
    title: 'Invariant Manifold & Poincaré Section Generation',
    url: 'https://github.com/dbethman/Invariant_Manifold_and_Poincare_Section_Generation',
    summary:
      'ASSET-driven Python toolkit targeting periodic CR3BP orbits, propagating stable/unstable invariant manifolds, and extracting continuous Poincaré plane crossings.',
    keyFiles: [
      'Manifold_Functions.py',
      'Closest_Transfer_L1L2',
      'L1_Manifold / L2_Halo_Manifolds',
    ],
    highlights: [
      'Targets periodic orbits via multiple shooting and LGL3 optimal control collocation, extracting stable/unstable eigenvectors from the Monodromy matrix.',
      'Applies lunar impact filtering (< 1,700 km radius) and enforces 1:1:1 aspect-ratio 3D visualizations with Earth and Moon spheres.',
      'Detects continuous Poincaré plane crossings via linear interpolation and maps 3D crossing velocities (Y, Z, V) with Geosynchronous Orbit (GEO) footprint references.',
    ],
    stack: ['Python', 'ASSET (asset_asrl)', 'NumPy', 'Matplotlib'],
  },
];

export const PROFILE = {
  name: 'Dylan Bethman',
  title: 'Aerospace Engineering Undergraduate',
  university: 'The University of Alabama',
  location: 'Tuscaloosa, AL',
  graduation: 'May 2028',
  degree: 'B.S. in Aerospace Engineering',
  gpa: '3.2 / 4.0',
  email: 'dbethman@gmail.com',
  phone: '(779) 216-0361',
  linkedin: 'https://www.linkedin.com/in/dbethman',
  github: 'https://github.com/dbethman',
  resumePath: '/assets/aistudio/Bethman_Dylan_Resume_58980ba2.pdf',
  heroHeadline: 'Astrodynamics, Trajectory Design, and Hands-On Engineering.',
  heroLead:
    'I study aerospace engineering at The University of Alabama. In the Astrodynamics and Space Research Laboratory, I am learning to use Python and ASSET to generate trajectories with complex constraints. My hands-on work ranges from rebuilding a Yamaha engine to integrating a Raspberry Pi into a 3D-Printer.',
};

export const RESEARCH_MODULES: ResearchModule[] = [
  {
    id: 'cr3bp-rkf45',
    index: '1',
    title: 'CR3BP Dynamics & RKF45 Integration',
    focus: 'Analytical derivation and adaptive numerical propagation',
    methods: ['Python', 'NumPy', 'RKF45', 'Matplotlib'],
    details: [
      'Completed foundational modules modeling both the general n-body problem and the Circular Restricted Three-Body Problem (CR3BP).',
      'Hand-derived the CR3BP rotating-frame equations of motion and implemented them for high-precision numerical integration in Python.',
      'Engineered an adaptive step-size Runge-Kutta-Fehlberg (RKF45) integrator to control local truncation error across sensitive close-approach regimes.',
    ],
    parameters: [
      {label: 'Dynamical Model', value: 'Earth–Moon CR3BP'},
      {label: 'Integrator', value: 'Adaptive RKF45'},
      {label: 'Coordinate Frame', value: 'Synodic Rotating'},
    ],
  },
  {
    id: 'shooting-continuation',
    index: '2',
    title: 'Single Shooting & Pseudo-Arclength Continuation',
    focus: 'Periodic orbit generation across Lagrange families',
    methods: ['PAC_Utilities.py', 'ASSET (asset_asrl)', 'Pseudo-Arclength', 'SciPy'],
    details: [
      'Developed the FamilySolver class (PAC_Utilities.py) combining differential correction and adaptive Pseudo-Arclength Continuation (dS step-scaling) across L1–L3 Planar Lyapunov and 3D Halo families.',
      'Implemented retry loops, gentle step-scaling in high-gradient regions, and real-time 3D surface-impact detection against Earth and Moon radii.',
      'Serialized converged orbit families to .pkl archives for 3D rotating-frame visualization and closest-approach telemetry alongside weekly reviews with Dr. Rohan Sood.',
    ],
    parameters: [
      {label: 'Orbit Families', value: 'L1–L3 Planar & Halo'},
      {label: 'Targeting Method', value: 'Shooting & PAC (dS)'},
      {label: 'Safety Check', value: '3D Surface Impact'},
    ],
    repoName: 'CR3BP-Orbital-Family-Generator',
    repoUrl: 'https://github.com/dbethman/CR3BP-Orbital-Family-Generator',
  },
  {
    id: 'manifolds-poincare',
    index: '3',
    title: 'Invariant Manifolds & Poincaré Maps',
    focus: 'Low-energy transfer topology and phase-space analysis',
    methods: ['Manifold_Functions.py', 'LGL3 Collocation', 'Poincaré Sections', 'Python'],
    details: [
      'Targeted periodic CR3BP orbits via multiple shooting and LGL3 optimal control collocation, extracting stable and unstable eigenvectors from the Monodromy matrix.',
      'Propagated manifold branches with lunar impact filtering (< 1,700 km radius) and continuous linear-interpolated Poincaré plane crossings.',
      'Matched L1 unstable to L2 stable transfer intersections (Closest_Transfer_L1L2) and mapped 3D crossing velocities (Y, Z, V) with GEO footprint references.',
    ],
    parameters: [
      {label: 'Collocation', value: 'ASSET LGL3'},
      {label: 'Lunar Filter', value: 'r < 1,700 km Cutoff'},
      {label: 'Phase Analysis', value: '3D (Y, Z, V) & GEO'},
    ],
    repoName: 'Invariant_Manifold_and_Poincare_Section_Generation',
    repoUrl: 'https://github.com/dbethman/Invariant_Manifold_and_Poincare_Section_Generation',
  },
  {
    id: 'asset-optimization',
    index: '4',
    title: 'Low-Thrust Transfer from L1 to L2',
    focus: 'Connecting invariant manifolds with a smooth throttle profile',
    methods: ['ASSET', 'Optimal control', 'CR3BP'],
    details: [
      'I used Poincaré sections to find candidate connections between the unstable manifold of an L1 orbit and the stable manifold of an L2 orbit.',
      'I then used optimal control in ASSET to connect the two trajectories. The simulated transfer required 5.30 m/s of Δv while maintaining smooth throttle control.',
      'I am integrating solar radiation pressure, atmospheric drag using NRLMSISE-00, and spherical harmonic gravity using the Pines method. I am also learning state estimation covariance and propulsion system mapping.',
    ],
    parameters: [
      {label: 'System', value: 'Earth–Moon'},
      {label: 'Transfer', value: 'L1 → L2'},
      {label: 'Simulated Δv', value: '5.30 m/s'},
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'airfoil-design',
    title: 'AEM 341 NACA 2412 Wing Box Design & FEA',
    category: 'Aerospace & Structures',
    origin: 'School Project',
    term: 'Fall 2026',
    location: 'Tuscaloosa, AL',
    teamContext: '6-Student Team · AEM 341 Wing Design',
    summary:
      'Designed and validated a two-spar, three-cell 6061-T6 aluminum wing box (250 mm NACA 2412 chord, 600 mm semi-span) under a 55° coordinated turn (n = 1.743), reconciling unidealized thin-walled theory, 12-boom idealization, and SolidWorks FEA.',
    primaryMetricLabel: 'Root Moment / Torque',
    primaryMetricValue: '8.43 N·m / 1.76 N·m',
    secondaryMetricLabel: 'Min Buckling / Yield MS',
    secondaryMetricValue: 'MS 11.7 / 131',
    highlights: [
      'Architected a two-spar, three-cell stressed-skin wing box using 1 mm 6061-T6 aluminum with 8 ribs spaced 66.67 mm inboard and 100 mm outboard.',
      'Evaluated 55° banked maneuver limit loads (n = 1.743, 32.23 N gross weight, 28.09 N lift per wing) producing 8.43 N·m root bending moment and 1.76 N·m leading-edge torque.',
      'Verified 12-boom structural idealization against unidealized thin-walled theory: matched bending inertia Ixx (66,626 mm⁴) within 1.6%, peak web shear within 1.6%, and peak von Mises stress (2.08 MPa) within 3.0%.',
      'Ran SolidWorks Simulation 2025 linear static FEA (39,887 tetrahedral nodes, 187 N/m² pressure), matching hand calculations at the critical inboard upper skin (1.83 MPa at 33.3 mm) while identifying 6.89 MPa rib–skin junction concentrations (MS = 39).',
    ],
    tools: ['SolidWorks FEA', 'MATLAB', 'Thin-Walled Beam Theory', '12-Boom Idealization', '6061-T6 Aluminum'],
    schematic: 'naca-structure',
    featured: true,
    coverImagePath: '/assets/wing_design/fig_5_fea_von_mises.png',
    reportPdfPath: '/assets/aistudio/Airfoil_Design_Project_e35e54cd.pdf',
    galleryFigures: [
      {
        title: 'SolidWorks FEA Von Mises Stress Distribution',
        caption: '39,887-node linear static FEA under 187 N/m² lower-skin pressure (6.89 MPa global peak at rib–skin junction, MS = 39).',
        imagePath: '/assets/wing_design/fig_5_fea_von_mises.png',
      },
      {
        title: 'Hand Calculation vs. FEA Spanwise Stress',
        caption: 'Exact agreement (1.83 MPa) at the critical upper-skin station (33.3 mm from root) across three sampled skin windows.',
        imagePath: '/assets/wing_design/fig_6_fea_vs_hand.png',
      },
      {
        title: 'Two-Spar Layout & 12-Boom Idealization',
        caption: 'Front spar at 0.20c (50.0 mm) and rear spar at 0.65c (162.5 mm) dividing the section into nose, box, and tail cells.',
        imagePath: '/assets/wing_design/fig_2_boom_idealization.png',
      },
      {
        title: 'Dimensioned Rib Placement Plan',
        caption: 'Eight 1 mm 6061-T6 ribs spaced 66.67 mm inboard to resist peak bending/buckling and 100 mm outboard.',
        imagePath: '/assets/wing_design/fig_3_rib_plan.png',
      },
      {
        title: 'Bending Moment & Torque vs. Spanwise Position',
        caption: 'Spanwise internal load distributions driving inboard rib spacing and skin-panel buckling checks (σcr = 26.1 MPa, MS = 11.7).',
        imagePath: '/assets/wing_design/fig_4_moment_torque.png',
      },
      {
        title: 'SolidWorks 3D Wing Box CAD Assembly',
        caption: 'Three-cell stressed-skin internal CAD model showing spars, lightening-hole ribs, and outer skin envelope.',
        imagePath: '/assets/wing_design/fig_7_cad_wingbox.png',
      },
      {
        title: 'Engineering Drawing — Three-Piece Rib & Planform',
        caption: 'Detailed manufacturing drawing specifying NACA 2412 coordinates, 3-piece rib dimensions, and station layout.',
        imagePath: '/assets/wing_design/fig_8_rib_drawing.png',
      },
      {
        title: 'Engineering Drawing — Front & Rear I-Beam Spars',
        caption: 'Dimensioned I-beam spar sections at 0.20c (28.72 mm web) and 0.65c (20.67 mm web) with 1.0 mm wall thickness.',
        imagePath: '/assets/wing_design/fig_9_spar_drawing.png',
      },
    ],
  },
  {
    id: 'naca-airfoil-testing',
    title: 'NACA Airfoil Aerodynamic Study (Python & XFOIL)',
    category: 'Astrodynamics & Simulation',
    origin: 'School Project',
    term: 'Fall 2026',
    location: 'Tuscaloosa, AL',
    teamContext: 'Group 13 · Python Automation & XFOIL',
    summary:
      'Authored Python automation scripts driving 160-node XFOIL sweeps across six NACA airfoils (1509, 3309, 0012, 2112, 2312, 4412) and Reynolds numbers (5×10⁴ to 10⁷), cross-checked against Thin Airfoil Theory.',
    primaryMetricLabel: 'Airfoils & Re Range',
    primaryMetricValue: '6 NACA · 5e4–1e7',
    secondaryMetricLabel: 'Angle of Attack',
    secondaryMetricValue: '−4° to 14°',
    highlights: [
      'Performed analytical Thin Airfoil Theory derivations by hand for NACA 1509 (α_L=0 = −0.02 rad, Cm,c/4 = −0.3142) and NACA 0012, and cross-checked all six airfoils.',
      'Developed Python automation scripts (160 panel nodes, ITER 200, α = −4° to 14°) generating all parametric XFOIL lift curves, Reynolds sweeps (drone to 747 scale), and thickness-to-chord contours (4%–20%).',
      'Evaluated inviscid vs. viscous (Re = 10⁶) Cp distributions, drag polars (CL vs CD), and peak aerodynamic efficiency (L/D), demonstrating why 9%-thick profiles outperform 12%-thick profiles in viscous L/D.',
    ],
    tools: ['Python', 'XFOIL', 'NumPy / Matplotlib', 'Thin Airfoil Theory'],
    schematic: 'airfoil-testing',
    featured: true,
    coverImagePath: '/assets/airfoil_project/fig_drag_polar_ld.png',
    reportLabel: 'Appendices PDF',
    reportPdfPath: '/assets/aistudio/NACA_Appendices.pdf',
    galleryFigures: [
      {
        title: 'Drag Polars & L/D Efficiency (Re = 10⁶)',
        caption: 'Viscous lift-to-drag efficiency and drag buckets across all six airfoils; 9%-thick profiles (1509, 3309) achieve lower pressure drag.',
        imagePath: '/assets/airfoil_project/fig_drag_polar_ld.png',
      },
      {
        title: 'Thin Airfoil Theory vs. XFOIL Lift Curves',
        caption: 'Python-automated comparison of analytical TAT, inviscid XFOIL, and viscous XFOIL (Re = 10⁶) across NACA 1509, 3309, 0012, 2312, 2112, and 4412.',
        imagePath: '/assets/airfoil_project/fig_tat_xfoil_cl.png',
      },
      {
        title: 'Reynolds Number Variation Study (5×10⁴ – 10⁷)',
        caption: 'Viscous stall-delay and CL,max sensitivity for NACA 1509 and 3309 spanning drone-scale to Boeing 747 Reynolds regimes.',
        imagePath: '/assets/airfoil_project/fig_reynolds_study.png',
      },
      {
        title: 'Thickness-to-Chord Contour Study (4% – 20%)',
        caption: 'Inviscid CL contour surface across t/c = 4% to 20% and α = −4° to 14° for NACA 15xx and 33xx camber families.',
        imagePath: '/assets/airfoil_project/fig_thickness_contour.png',
      },
      {
        title: 'Inviscid vs. Viscous Cp Pressure Distributions',
        caption: 'NACA 1509 Cp profiles at α = 0°, 4°, 8°, and 12° illustrating suction reduction, transition kink, and trailing-edge separation.',
        imagePath: '/assets/airfoil_project/fig_cp_1509.png',
      },
    ],
  },
  {
    id: 'lexus-ls400',
    title: 'Lexus LS400 Repairs & Upgrades',
    category: 'Mechanical & Hardware',
    origin: 'Personal Project',
    term: '2025–2026',
    location: 'Manhattan, IL',
    teamContext: 'Independent work on my own car',
    summary: 'I rebuilt the alternator, upgraded the suspension and brakes, and added a wired AUX input while keeping the original head unit.',
    primaryMetricLabel: 'Suspension',
    primaryMetricValue: 'Megan Racing coilovers',
    secondaryMetricLabel: 'Audio',
    secondaryMetricValue: 'Wired FM modulator',
    workSections: [
      {title: 'Suspension & brakes', schematic: 'coilover-brakes'},
      {title: 'Charging & ignition', schematic: 'alternator-diagnostics'},
      {title: 'Wired AUX installation', schematic: 'fm-modulator'},
      {title: 'Steering & interior repairs'},
    ],
    highlights: [
      'I replaced the factory suspension with adjustable Megan Racing coilovers and new bushings. I set the ride height and checked wheel clearance, then installed upgraded brake pads and rotors.',
      'I rebuilt the alternator with a new rectifier, bearings, carbon brushes, and rubber insulators. Before replacing the ignition coil, I measured 0.7 Ω across the primary winding and 12.6 kΩ across the secondary. I also replaced the spark plugs, plug wires, distributor cap, and battery.',
      'I connected a wired FM modulator between the antenna cable and the head unit. The AUX cable feeds audio into the modulator, which sends it through the radio’s antenna input. I can play audio by tuning the radio to the modulator’s FM frequency.',
      'I replaced the power steering pump and 3D-printed replacement brackets for the broken A/C vents.',
    ],
    tools: ['Multimeter diagnostics', 'Alternator rebuild', 'Suspension geometry', 'Brake service', 'FM modulation', '3D printing'],
    featured: true,
    comparisonPhotos: {
      before: {
        label: 'Before · Stock',
        caption: 'Baseline factory struts and OEM wheels prior to suspension overhaul.',
        imagePath: '/assets/aistudio/1000004517_2c7156ad.JPG',
        objectPosition: '50% 56%',
      },
      after: {
        label: 'After · Coilovers',
        caption: 'Lowered stance after Megan Racing coilover, bushing, brake, and wheel installation.',
        imagePath: '/assets/aistudio/1000014434_608e55b6.JPG',
        objectPosition: '50% 54%',
      },
    },
  },
  {
    id: 'engine-rebuild-250cc',
    title: 'Yamaha Raptor 250cc Top-End Engine Rebuild',
    category: 'Mechanical & Hardware',
    origin: 'Personal Project',
    term: 'Summer 2025',
    location: 'Manhattan, IL',
    teamContext: 'Independent Powertrain Restoration',
    summary:
      'Restored compression and full running condition to a non-operational 250cc four-stroke ATV engine through piston, ring, and carburetor overhaul.',
    primaryMetricLabel: 'Displacement',
    primaryMetricValue: '250 cc Four-Stroke',
    secondaryMetricLabel: 'Outcome',
    secondaryMetricValue: 'Compression Restored',
    highlights: [
      'Disassembled a non-operational Yamaha Raptor 250 engine and replaced worn pistons and piston rings to restore cylinder sealing.',
      'Cleaned, jet-cleared, and rebuilt the carburetor assembly, restoring engine compression, throttle response, and overall performance.',
    ],
    tools: ['Engine Disassembly', 'Carburetor Rebuild', 'Torque & Clearance Inspection'],
    coverImagePath: '/src/assets/images/piston_and_rings_1795493320579.jpg',
    coverStyle: 'photo',
    galleryTabLabel: 'Diagrams & Photos',
    galleryFigures: [
      {
        title: '250cc SOHC Top-End Cylinder Head Removal Diagram',
        caption:
          'Exploded top-end teardown layout: tappet inspection caps, valve cover hardware, SOHC finned cylinder head with cam sprocket & chain, single-bore head gasket, dowel pins, and finned cylinder barrel.',
        imagePath: '/src/assets/images/raptor_head_removal_single_1795493333893.jpg',
        surface: 'light',
      },
      {
        title: '250cc Forged Piston, Ring Set & Wrist Pin',
        caption:
          'Single-cylinder piston crown with twin valve reliefs alongside the top compression ring, second scraper ring, 3-piece wavy oil control ring, wrist pin, and circlips.',
        imagePath: '/src/assets/images/piston_and_rings_1795493320579.jpg',
        surface: 'dark',
      },
    ],
  },
  {
    id: 'tensegrity',
    title: 'Self-Deploying Tensegrity Structure',
    category: 'Aerospace & Structures',
    origin: 'School Project',
    term: 'Fall 2026',
    location: 'Tuscaloosa, AL',
    teamContext: 'Aerospace Structures Lab · Team project',
    summary: 'Our five-rod structure supported 5 lb without the rods touching. I modeled how tension in 15 cables holds the assembly in equilibrium before loading.',
    primaryMetricLabel: 'Test load',
    primaryMetricValue: '5 lb',
    secondaryMetricLabel: 'Measured rod strain',
    secondaryMetricValue: '−24 µε',
    highlights: [
      'We cut five acrylic rods to 200 mm and connected them with 8 lb monofilament line. Slotted, 3D-printed end caps let us adjust the tension without rebuilding the assembly.',
      'I modeled the ten rod endpoints as two pentagons rotated 54° relative to each other. Three force balances per node and 20 axial member forces gave me a 30 × 20 equilibrium matrix.',
      'For the unloaded model, I neglected self-weight and solved A T = 0. I used SciPy to find the null space and linear programming to keep all rods in compression and all cables in tension. I checked that the net force at each node was nearly zero.',
      'Our Abaqus model predicted −31.393 µε at midspan. The gauge measured −24 µε, a compressive strain 23.6% smaller in magnitude than predicted. We shifted the load away from the gauged rod to keep the rods apart, so the rods carried unequal loads.',
      'The deployed structure exceeded 150 mm in every direction. When folded, it was slightly too tall for the 150 mm cube. Shortening the rods could improve packing but would also reduce the deployed width.',
    ],
    tools: ['Python', 'SciPy', 'Matplotlib', 'SolidWorks', 'Abaqus', '3D printing', 'Strain gauges'],
    coverImagePath: '/assets/tensegrity/equilibrium.jpg',
    reportPdfPath: '/assets/tensegrity/report.pdf',
    galleryFigures: [
      {
        title: 'Prototype under a 5 lb load',
        caption: 'The off-center weight kept adjacent rods apart. The slight tilt of the loading plate shows the uneven deformation.',
        imagePath: '/assets/tensegrity/load-test.png',
      },
      {
        title: 'SolidWorks assembly',
        caption: 'Ten horizontal lines form the two pentagonal rims. Five more lines pull the structure open as it deploys.',
        imagePath: '/assets/tensegrity/assembly.jpg',
      },
      {
        title: 'Adjustable end caps',
        caption: 'Wrapping the fishing line around the printed knobs allowed small tension adjustments after tying the knots.',
        imagePath: '/assets/tensegrity/endcaps.png',
      },
      {
        title: 'Python equilibrium model',
        caption: 'The black points mark the ten nodes. Red rods carry compression and blue lines carry tension.',
        imagePath: '/assets/tensegrity/equilibrium.jpg',
      },
      {
        title: 'Abaqus strain analysis',
        caption: 'We fixed one end of the acrylic rod and applied the resultant cable force at the other. A midpoint probe corresponded to the strain gauge location.',
        imagePath: '/assets/tensegrity/abaqus.jpg',
      },
    ],
  },
  {
    "id": "octoprint",
    "title": "Raspberry Pi Print Controller",
    "category": "Mechanical & Hardware",
    "origin": "Personal Project",
    "term": "Summer 2025",
    "location": "Manhattan, IL",
    "teamContext": "Independent build",
    "summary": "I connected a 3D printer to a Raspberry Pi to enable remote file uploads through OctoPrint.",
    "primaryMetricLabel": "Controller",
    "primaryMetricValue": "Raspberry Pi",
    "secondaryMetricLabel": "Software",
    "secondaryMetricValue": "OctoPrint",
    "highlights": [
      "I configured OctoPrint to accept remote G-code uploads.",
      "The setup gave me the option to record timelapses of 3D prints."
    ],
    "tools": [
      "OctoPrint",
      "Raspberry Pi",
      "G-code"
    ]
  },
  {
    "id": "plex",
    "title": "Linux Media Server",
    "category": "Mechanical & Hardware",
    "origin": "Personal Project",
    "term": "Summer 2025",
    "location": "Manhattan, IL",
    "teamContext": "Independent build",
    "summary": "I converted an older laptop into a local server for photo backups and media streaming.",
    "primaryMetricLabel": "Platform",
    "primaryMetricValue": "Linux",
    "secondaryMetricLabel": "Server",
    "secondaryMetricValue": "Plex",
    "highlights": [
      "I consolidated personal photos and videos on network storage.",
      "I configured Plex to stream media over the home network."
    ],
    "tools": [
      "Linux",
      "Plex",
      "Networking"
    ]
  },
  {
    "id": "phone",
    "title": "Smartphone Screen and Battery Repair",
    "category": "Mechanical & Hardware",
    "origin": "Personal Project",
    "term": "Summer 2025",
    "location": "Manhattan, IL",
    "teamContext": "Independent repair",
    "summary": "I restored a damaged smartphone by replacing its screen and battery.",
    "primaryMetricLabel": "Parts replaced",
    "primaryMetricValue": "2",
    "secondaryMetricLabel": "Result",
    "secondaryMetricValue": "Working phone",
    "highlights": [
      "I sourced compatible replacement parts and disassembled the phone.",
      "I installed the screen and battery, reassembled the device and checked that it worked."
    ],
    "tools": [
      "Microelectronics",
      "Hardware repair"
    ]
  },
];

export const HERO_METRICS = [
  {
    label: 'Research Lab',
    value: 'Astrodynamics & Space',
    sub: 'L1 to L2 transfer · 5.30 m/s Δv',
  },
  {
    label: 'Education',
    value: 'B.S. Aerospace · 2028',
    sub: 'The University of Alabama · Junior · May 2028',
  },
  {
    label: 'Technical Builds',
    value: `${PROJECTS.length} Engineering Projects`,
    sub: `${PROJECTS.filter(p => p.origin === 'School Project').length} academic · ${PROJECTS.filter(p => p.origin === 'Personal Project').length} independent`,
  },
  {
    label: 'Academic Merit',
    value: '4× UA Scholarships',
    sub: 'Presidential, Provost, Competitive & Engineering',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'astrodynamics',
    title: 'Astrodynamics & Numerical Computing',
    subtitle: 'Orbital mechanics, ODE solvers, and high-speed scientific Python',
    items: [
      {name: 'Python', context: 'CR3BP, RKF45, single shooting & manifolds'},
      {name: 'ASSET', context: 'Astrodynamics Software & Science Enabling Toolkit'},
      {name: 'MATLAB', context: 'Wing bending/torque plots & numerical methods'},
      {name: 'NumPy', context: 'Vectorized state propagation & STM linear algebra'},
      {name: 'SciPy', context: 'Numerical routines & scientific optimization'},
      {name: 'Numba', context: 'JIT-compiled numerical integration loops'},
      {name: 'Matplotlib', context: '3D orbit families, Poincaré maps & velocity plots'},
    ],
  },
  {
    id: 'cad-fea',
    title: 'CAD, FEA & Aerodynamics',
    subtitle: 'Structural idealization, finite element analysis, and airfoil performance',
    items: [
      {name: 'SolidWorks', context: 'Wing box CAD & 2025 linear static FEA'},
      {name: 'Abaqus', context: 'Finite element structural stability analysis'},
      {name: 'XFOIL', context: 'Viscous & inviscid airfoil polars across 6 NACA profiles'},
    ],
  },
  {
    id: 'software-systems',
    title: 'Embedded, Systems & Data',
    subtitle: 'Version control, CLI tooling, microcontrollers, and SQL',
    items: [
      {name: 'Git / GitHub', context: 'Research codebase version control & team collaboration'},
      {name: 'Linux / Command Line', context: 'CLI scripting & scientific computing workflows'},
      {name: 'VS Code', context: 'Primary Python, C++ & MATLAB IDE workflow'},
      {name: 'OctoPrint', context: 'Remote G-code uploads and optional timelapse recording'},
      {name: 'Ultimaker Cura', context: '3D printing and slicing'},
      {name: 'Arduino IDE', context: 'Microcontroller prototyping & sensor interfacing'},
      {name: 'SQL Databases', context: 'Inventory tracking & e-commerce integration'},
      {name: 'Microsoft Office Suite', context: 'Engineering reports, WBS & Gantt schedules'},
    ],
  },
  {
    id: 'hardware-certifications',
    title: 'Hardware, Diagnostics & Certifications',
    subtitle: 'Shop safety, electrical troubleshooting, and powertrain mechanics',
    items: [
      {name: 'Certified Forklift Operator', context: 'Active safety & warehouse certification (2024–2027)'},
      {name: 'Electrical Diagnostics', context: 'Multimeter resistance & continuity testing'},
      {name: 'Powertrain & Chassis Work', context: 'Engine rebuilds, alternators & coilover installs'},
      {name: 'Composite Testing', context: 'Formula SAE carbon-fiber tank & sealant evaluation'},
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'astrodynamics-lab',
    role: 'Undergraduate Researcher',
    organization: 'Astrodynamics and Space Research Laboratory',
    location: 'Tuscaloosa, AL',
    period: 'Spring 2026 – Present',
    type: 'Research',
    highlights: [
      'Modeled the ephemeris and Circular Restricted 3-Body Problem (CR3BP) dynamics to simulate realistic gravitational environments using Python',
      'Learned the Astrodynamics Software and Science Enabling Toolkit (ASSET) to allow advanced orbital trajectory optimization',
      'Designed a single-shooting method utilizing libraries like ASSET’s odePhase and NumPy to generate complete orbital families, including planar Lyapunov and Halo orbits',
      'Calculated stable and unstable invariant manifolds and generated Poincaré sections to design energy-efficient spacecraft transfer trajectories',
      'Leveraged ASSET’s optimal control functions to join the generated manifolds to create a low Δv (5m/s) trajectory between L1 and L2 while keeping the throttle control smooth',
      'Developing and integrating different models such as SRP, drag (NRLMSISE-00), spherical harmonics (pines)',
      'Learning to compute state estimate covariance and propulsion system mapping',
      'Present weekly progress to Dr. Rohan Sood and fellow researchers',
    ],
  },
  {
    id: 'crimson-racing',
    role: 'Powertrain Team Member',
    organization: 'Crimson Racing Team (Formula SAE)',
    location: 'Tuscaloosa, AL',
    period: 'Fall 2024 – Spring 2025',
    type: 'Engineering Team',
    highlights: [
      'Assisted with testing a carbon-fiber fuel tank designed to reduce Formula SAE vehicle mass and evaluated sealants for leak prevention and safety.',
      'Attended weekly engineering knowledge-transfer meetings covering powertrain design, packaging, and prototyping.',
    ],
  },
  {
    id: 'seven-sigma',
    role: 'E-Commerce Integration',
    organization: 'Seven Sigma Arms',
    location: 'Manhattan, IL',
    period: 'May 2022 – Aug 2026',
    type: 'Industry',
    highlights: [
      'Managed external sales channels across Armslist and Gunbroker.',
      'Assisted with inventory management and database updates using an SQL database.',
    ],
  },
  {
    id: 'berkots',
    role: 'Forklift Driver / Logistics',
    organization: "Berkot's Super Foods Warehouse",
    location: 'Joliet, IL',
    period: 'May 2025 – Aug 2026',
    type: 'Industry',
    highlights: [
      'Developed logistics coordination and time-management skills in a high-throughput warehouse.',
      'Trained new employees on order picking, trailer loading, and certified forklift operation safety.',
    ],
  },
  {
    id: 'tractor-supply',
    role: 'Team Member',
    organization: 'Tractor Supply Company',
    location: 'New Lenox, IL',
    period: 'Apr 2024 – Aug 2024',
    type: 'Industry',
    highlights: [
      'Communicated clearly and concisely to assist customers with hardware, equipment, and store inventory.',
    ],
  },
];

export const CAMPUS_INVOLVEMENT = [
  {
    name: 'American Institute of Aeronautics & Astronautics (AIAA)',
    period: 'Fall 2026 – Present',
    role: 'Student Member',
  },
  {
    name: 'UA Crimson Car Club',
    period: '2024 – Present',
    role: 'Active Member',
  },
  {
    name: 'UA Outdoor Recreation Club',
    period: '2024 – Present',
    role: 'Active Member',
  },
];

export const HONORS_AWARDS = [
  {
    title: 'Presidential National Housing Scholarship',
    period: '2024–2028',
    institution: 'The University of Alabama',
  },
  {
    title: 'Provost Academic Excellence Scholarship',
    period: '2024–2028',
    institution: 'The University of Alabama',
  },
  {
    title: 'UA Competitive Achievement Scholarship',
    period: '2024–2028',
    institution: 'The University of Alabama',
  },
  {
    title: 'UA Engineering Scholarship',
    period: '2024–2028',
    institution: 'College of Engineering',
  },
];

export const COURSEWORK_SUMMARY = [
  {label: 'Classification', value: 'Junior (Good Standing)'},
  {label: 'Credits Earned', value: '84 · 72 UA + 12 transfer'},
  {label: 'Overall GPA', value: '3.2 / 4.0'},
  {label: 'Spring 2027', value: '15 registered credits'},
];

export const COURSEWORK_ITEMS: CourseworkItem[] = [
  // Completed Aerospace & Engineering (B- & Above)
  {
    code: 'AEM 251',
    title: 'Mechanics of Materials I Laboratory',
    credits: '1',
    term: 'Spring 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: A+',
  },
  {
    code: 'AEM 121',
    title: 'Introduction to Aerospace Engineering',
    credits: '1',
    term: 'Fall 2024',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: A',
  },
  {
    code: 'AEM 264',
    title: 'Dynamics',
    credits: '3',
    term: 'Spring 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: A-',
  },
  {
    code: 'AEM 249',
    title: 'Algorithm Development & Implementation',
    credits: '3',
    term: 'Fall 2024',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: B+',
  },
  {
    code: 'AEM 250',
    title: 'Mechanics of Materials I',
    credits: '3',
    term: 'Spring 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: B',
  },
  {
    code: 'AEM 201',
    title: 'Statics',
    credits: '3',
    term: 'Fall 2025',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: B',
  },
  {
    code: 'ENGR 161',
    title: 'Small-Scale Engineering Graphics',
    credits: '1',
    term: 'Spring 2025',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: B',
  },
  // Completed Mathematics & Physics (B- & Above)
  {
    code: 'MATH 125',
    title: 'Calculus I',
    credits: '4',
    term: 'Fall 2024',
    group: 'Completed Core',
    discipline: 'Math & Science',
    status: 'Completed',
    highlight: 'Grade: A',
  },
  {
    code: 'MATH 237',
    title: 'Introduction to Linear Algebra',
    credits: '3',
    term: 'Fall 2025',
    group: 'Completed Core',
    discipline: 'Math & Science',
    status: 'Completed',
    highlight: 'Grade: A',
  },
  {
    code: 'PH 105',
    title: 'General Physics with Calculus I',
    credits: '4',
    term: 'Spring 2025',
    group: 'Completed Core',
    discipline: 'Math & Science',
    status: 'Completed',
    highlight: 'Grade: A-',
  },
  {
    code: 'PH 106',
    title: 'General Physics with Calculus II',
    credits: '4',
    term: 'Fall 2025',
    group: 'Completed Core',
    discipline: 'Math & Science',
    status: 'Completed',
    highlight: 'Grade: B-',
  },
  {
    code: 'MATH 238',
    title: 'Applied Differential Equations I',
    credits: '3',
    term: 'Spring 2026',
    group: 'Completed Core',
    discipline: 'Math & Science',
    status: 'Completed',
    highlight: 'Grade: B',
  },
  // Completed Honors & General Education (B- & Above)
  {
    code: 'UH 100',
    title: 'Honors Connections',
    credits: '2',
    term: 'Fall 2024',
    group: 'Completed Core',
    discipline: 'Honors & Gen Ed',
    status: 'Completed',
    highlight: 'Grade: A-',
  },
  {
    code: 'EN 101',
    title: 'English Composition I',
    credits: '3',
    term: 'Fall 2023',
    group: 'Completed Core',
    discipline: 'Honors & Gen Ed',
    status: 'Completed',
    highlight: 'Grade: A',
  },
  {
    code: 'EN 102',
    title: 'English Composition II',
    credits: '3',
    term: 'Spring 2024',
    group: 'Completed Core',
    discipline: 'Honors & Gen Ed',
    status: 'Completed',
    highlight: 'Grade: B',
  },
  {
    code: 'MUS 121',
    title: 'Introduction to Listening',
    credits: '3',
    term: 'Spring 2025',
    group: 'Completed Core',
    discipline: 'Honors & Gen Ed',
    status: 'Completed',
    highlight: 'Grade: A',
  },
  // Fall 2026 In-Progress & Spring 2027 Preregistered
  {
    code: 'AEM 313',
    title: 'Aerodynamics',
    credits: '3',
    term: 'Fall 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: B',
  },
  {
    code: 'AEM 341',
    title: 'Aerospace Structures',
    credits: '3',
    term: 'Fall 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: B-',
  },
  {
    code: 'AEM 351',
    title: 'Aerospace Structures Laboratory',
    credits: '1',
    term: 'Fall 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: A-',
  },
  {
    code: 'ME 215',
    title: 'Thermodynamics I',
    credits: '3',
    term: 'Fall 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: A-',
  },
  {
    code: 'AEM 395',
    title: 'Professional Development in Aerospace Engineering',
    credits: '3',
    term: 'Fall 2026',
    group: 'Completed Core',
    discipline: 'Aerospace & ME',
    status: 'Completed',
    highlight: 'Grade: A-',
  },
  {
    code: 'AEM 368',
    title: 'Flight Mechanics',
    credits: '3',
    term: 'Spring 2027',
    group: 'Spring 2027',
    discipline: 'Aerospace & ME',
    status: 'Preregistered',
  },
  {
    code: 'AEM 413',
    title: 'Compressible Flow',
    credits: '3',
    term: 'Spring 2027',
    group: 'Spring 2027',
    discipline: 'Aerospace & ME',
    status: 'Preregistered',
  },
  {
    code: 'ME 349',
    title: 'Engineering Analysis',
    credits: '3',
    term: 'Spring 2027',
    group: 'Spring 2027',
    discipline: 'Aerospace & ME',
    status: 'Preregistered',
  },
  {
    "code": "AEM 311",
    "title": "Fluid Mechanics",
    "term": "Spring 2026",
    "credits": "3",
    "discipline": "Aerospace & ME",
    "group": "Completed Core",
    "status": "Completed",
    "highlight": "Grade: B-"
  },
  {
    "code": "CH 101",
    "title": "General Chemistry",
    "term": "Fall 2024",
    "credits": "4",
    "discipline": "Math & Science",
    "group": "Completed Core",
    "status": "Completed",
    "highlight": "Grade: B-"
  },
  {
    "code": "ARH 151",
    "title": "Introduction to Visual Arts",
    "term": "Fall 2026",
    "credits": "3",
    "discipline": "Honors & Gen Ed",
    "group": "Completed Core",
    "status": "Completed",
    "highlight": "Grade: A"
  },
  {
    "code": "ARH 255",
    "title": "Art History I",
    "term": "Spring 2027",
    "credits": "3",
    "discipline": "Honors & Gen Ed",
    "group": "Spring 2027",
    "status": "Preregistered"
  },
  {
    "code": "PY 101",
    "title": "Introduction to Psychology",
    "term": "Spring 2027",
    "credits": "3",
    "discipline": "Honors & Gen Ed",
    "group": "Spring 2027",
    "status": "Preregistered"
  },
  // Senior Sequence (Remaining Core)
  {
    code: 'AEM 402',
    title: 'Integrated Aerospace Design I',
    credits: '3',
    term: 'Fall 2027',
    group: 'Senior Sequence',
    discipline: 'Aerospace & ME',
    status: 'Planned',
  },
  {
    code: 'AEM 408',
    title: 'Propulsion Systems',
    credits: '3',
    term: 'Fall 2027',
    group: 'Senior Sequence',
    discipline: 'Aerospace & ME',
    status: 'Planned',
  },
  {
    code: 'AEM 468',
    title: 'Flight Dynamics & Control',
    credits: '3',
    term: 'Fall 2027',
    group: 'Senior Sequence',
    discipline: 'Aerospace & ME',
    status: 'Planned',
  },
  {
    code: 'AEM 404',
    title: 'Integrated Aerospace Design II',
    credits: '3',
    term: 'Spring 2028',
    group: 'Senior Sequence',
    discipline: 'Aerospace & ME',
    status: 'Planned',
  },
  {
    code: 'AEM 451',
    title: 'Aircraft Structural Design',
    credits: '3',
    term: 'Spring 2028',
    group: 'Senior Sequence',
    discipline: 'Aerospace & ME',
    status: 'Planned',
  },
  {
    code: 'AEM 420 / 461',
    title: 'Aerospace Computational & Technical Electives',
    credits: '12',
    term: '2027–2028',
    group: 'Senior Sequence',
    discipline: 'Aerospace & ME',
    status: 'Planned',
  },
];

