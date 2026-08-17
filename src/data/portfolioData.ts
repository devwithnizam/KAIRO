import { Project, Service, ProcessStep, Experiment, Testimonial } from '../types';

export const HERO_CHARACTER_IMAGE = '/images/kairo_hero_character_1786733815643-removebg-preview.png';

export const PROJECTS: Project[] = [
  {
    id: 'nexus',
    number: '01',
    title: 'NEXUS',
    client: 'Cyberdyne Systems & Void Labs',
    category: 'Spatial Design & WebGL 3D',
    year: '2026',
    image: '/images/nexus_project_1786733850270.jpg',
    description: 'An interactive cybernetic design system and real-time 3D data cockpit built for decentralized computing clusters. Features custom glTF shaders and GPU-accelerated node visualizers.',
    tags: ['WebGL', 'GLSL Shaders', 'Three.js', 'React 19', 'Design Systems'],
    deliverables: ['Spatial Architecture', 'Interactive HUD', 'Design Tokens', 'Design System Core'],
    role: 'Lead Creative Developer & Art Director',
    accentColor: '#E50914',
    liveUrl: 'https://nexus.kairo.design'
  },
  {
    id: 'vanta',
    number: '02',
    title: 'VANTA',
    client: 'Monolith Spatial Arts Festival',
    category: 'Immersive Audio-Visual Experience',
    year: '2025',
    image: '/images/vanta_project_1786733862355.jpg',
    description: 'A dark luxury interactive monolith installation explored across physical and digital dimensions. Visitors control spatial sound frequencies and volumetric light beams in real-time.',
    tags: ['Web Audio API', 'Spatial UI', 'Generative Sound', 'GSAP ScrollTrigger'],
    deliverables: ['Real-time Audio Engine', '3D Monolith Render', 'Exhibition Microsite', 'Sound Synthesis'],
    role: 'Creative Technologist',
    accentColor: '#FF3B30',
    liveUrl: 'https://vanta.kairo.design'
  },
  {
    id: 'aether',
    number: '03',
    title: 'AETHER',
    client: 'Neural Biomecha Robotics Corp',
    category: 'Generative AI Identity & UI',
    year: '2025',
    image: '/images/aether_project_1786733876502.jpg',
    description: 'Next-generation visual identity and tactile interface design for an autonomous humanoid robotics operating system. Built around organic fluid motions and hyper-precise cyber typography.',
    tags: ['Brand Identity', 'Motion Choreography', 'Next Gen UI', 'Design Engineering'],
    deliverables: ['Kinetic Typography System', 'Interactive Telemetry', 'Brand World Guidelines', 'Component Kit'],
    role: 'Principal Visual Designer',
    accentColor: '#E50914',
    liveUrl: 'https://aether.kairo.design'
  },
  {
    id: 'nova',
    number: '04',
    title: 'NOVA',
    client: 'Supersonic Hypercar Dynamics',
    category: 'Automotive Digital Cockpit',
    year: '2024',
    image: '/images/nova_project_1786733893256.jpg',
    description: 'High-velocity digital telemetry dashboard engineered for Mach-1 prototype testing. Features millisecond-latency instrumentation charts and tactile touch haptics.',
    tags: ['Automotive HMI', 'Ultra-Low Latency', 'Telemetry Dashboards', 'Dark Mode UI'],
    deliverables: ['Instrument Cluster HMI', 'Companion Mobile App', 'HUD Projections', 'Telemetry Visualizer'],
    role: 'HMI Creative Lead',
    accentColor: '#FF3B30',
    liveUrl: 'https://nova.kairo.design'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    number: '01',
    title: 'DIGITAL DESIGN',
    subtitle: 'Art Direction, Visual Systems & High-Fashion UI',
    description: 'Architecting unforgettable digital brand universes with uncompromising aesthetic precision. From bespoke typographic choreography to modular enterprise-scale design tokens.',
    skills: ['Art Direction & Concepting', 'Design Systems & Tokens', 'High-End Editorial Layouts', 'Brand Worldbuilding', '3D Asset Creation'],
    deliverables: ['Figma Master Libraries', 'Design System Documentation', '3D Prototypes', 'Responsive Layout Kits']
  },
  {
    id: 's2',
    number: '02',
    title: 'CREATIVE DEVELOPMENT',
    subtitle: 'WebGL, Three.js, React & Custom Shaders',
    description: 'Engineering silky smooth 60fps web experiences that blur the boundary between websites and video games. Transforming complex creative visions into production-grade code.',
    skills: ['Three.js & WebGL', 'Custom GLSL Shaders', 'React 19 & TypeScript', 'GSAP Animation Systems', 'Audio-Visual Reactive Engines'],
    deliverables: ['Production Web Applications', 'Interactive 3D Canvases', 'Performant Component Kits', 'API Integrations']
  },
  {
    id: 's3',
    number: '03',
    title: 'MOTION & INTERACTION',
    subtitle: 'Kinetic Typography, Micro-Interactions & Haptics',
    description: 'Breathing life into static interfaces with cinematic choreographies, smooth scroll architectures, and tactile physics-driven micro-interactions.',
    skills: ['Kinetic Typography Reveal', 'GSAP ScrollTrigger Architecture', 'Physics-Driven Interactions', 'Sound Design & Web Audio', 'Mobile Gesture Control'],
    deliverables: ['Custom Scroll Sequences', 'Micro-Interaction Blueprints', 'Audio Reactive Sound FX', 'Lottie & Framer Assets']
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER & AUDIT',
    phase: 'Phase 01',
    duration: 'Week 1',
    description: 'Deconstructing brand DNA, competitive positioning, aesthetic targets, and technical boundaries to establish an uncompromising creative thesis.',
    bullets: ['Aesthetic moodboarding & visual territory mapping', 'Technical feasibility & WebGL pipeline check', 'Core user narrative & story arc formulation']
  },
  {
    number: '02',
    title: 'DEFINE & DIRECT',
    phase: 'Phase 02',
    duration: 'Week 2',
    description: 'Crafting the typographic spine, crimson color harmonies, custom 3D concepts, and interactive physics principles.',
    bullets: ['Custom typography & layout grid systems', 'Art direction & 3D styling benchmarks', 'Interactive prototyping & motion guidelines']
  },
  {
    number: '03',
    title: 'DESIGN & PROTOTYPE',
    phase: 'Phase 03',
    duration: 'Week 3-4',
    description: 'Building full-fidelity editorial layouts, micro-interactions, responsive states, and high-impact keyframes with mathematical rigor.',
    bullets: ['High-contrast desktop & mobile viewports', 'Kinetic typography choreography', 'Shader & lighting tests in 3D scene']
  },
  {
    number: '04',
    title: 'DEVELOP & OPTIMIZE',
    phase: 'Phase 04',
    duration: 'Week 5-6',
    description: 'Coding high-performance WebGL, GSAP ScrollTrigger timelines, responsive fluid layouts, and GPU-optimized rendering passes.',
    bullets: ['Strict TypeScript & modular React architecture', 'Sub-millisecond asset loading & lazy strategy', 'Cross-device fluid responsiveness & fallback logic']
  },
  {
    number: '05',
    title: 'DELIVER & ELEVATE',
    phase: 'Phase 05',
    duration: 'Week 7',
    description: 'Final frame-rate profiling, sound integration, SEO metadata hardening, and high-impact showcase launch.',
    bullets: ['Awwwards submission readiness audit', 'Production deployment & CDN tuning', 'Video showcase capture for social reels']
  }
];

export const EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-1',
    title: 'CYBER MATRIX GLYPH CASCADE',
    category: 'Kinetic Canvas',
    interactiveType: 'matrix',
    description: 'Real-time crimson Japanese Katakana and hexadecimal glyph stream reacting to pointer velocity.'
  },
  {
    id: 'exp-2',
    title: 'QUANTUM GRAVITY PARTICLES',
    category: 'Physics Simulation',
    interactiveType: 'particles',
    description: '2,000 GPU-computed particles attracted to cursor mass with red glow refraction.'
  },
  {
    id: 'exp-3',
    title: 'SYNTHETIC AUDIO REACTIVE HUD',
    category: 'Web Audio API',
    interactiveType: 'audio',
    description: 'Sine-wave frequency synthesizer generating real-time oscilloscopes and cyber harmonics.'
  },
  {
    id: 'exp-4',
    title: 'CHROMATIC GLITCH DISTORTION',
    category: 'Shader Filter',
    interactiveType: 'glitch',
    description: 'Interactive RGB split and scanline displacement triggered on click and drag.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'THE EXPERIENCE FELT LESS LIKE A WEBSITE AND MORE LIKE ENTERING ANOTHER WORLD. KAIRO REDEFINED OUR DIGITAL BENCHMARK.',
    author: 'Elena Rostova',
    role: 'Head of Design & Experience',
    company: 'Sony Interactive / Void Group',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5
  },
  {
    id: 't2',
    quote: 'KAIRO DELIVERS UNCOMPROMISING AESTHETICS PAIRED WITH BLISTERING 60FPS CODE EXECUTION. A RARITY IN CREATIVE ENGINEERING.',
    author: 'Marcus Vance',
    role: 'VP Product & Innovation',
    company: 'Phantom Studio Berlin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5
  },
  {
    id: 't3',
    quote: 'OUR LAUNCH CONVERSIONS TRIPLED AND WE SECURED TWO AWWWARDS SOTD. WORKING WITH KAIRO WAS PURE VISIONARY CRAFT.',
    author: 'Kenji Sato',
    role: 'Executive Creative Director',
    company: 'Shibuya Cyber Arts Tokyo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5
  }
];

export const STATS = [
  { value: 8, suffix: '+', label: 'YEARS' },
  { value: 120, suffix: '+', label: 'PROJECTS' },
  { value: 32, suffix: '', label: 'GLOBAL CLIENTS' }
];

export const AWARDS = [
  { year: '2026', org: 'Awwwards', title: 'Site of the Year Nominee & Developer Award', project: 'NEXUS' },
  { year: '2025', org: 'FWA', title: 'FWA of the Day & Best WebGL Experience', project: 'VANTA' },
  { year: '2025', org: 'Tokyo TDC', title: 'Typography Annual Annual Winner', project: 'AETHER' },
  { year: '2024', org: 'Cannes Lions', title: 'Digital Craft Silver Lion', project: 'NOVA' }
];
