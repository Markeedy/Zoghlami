import { Project, EducationAsset } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-sahara-01',
    title: 'The Sahara Desert & Climate Systems',
    discipline: 'Geography & Climate',
    duration: 60,
    createdAt: '2026-08-05',
    engagementScore: 94,
    language: 'English',
    transcript:
      'The Sahara is the largest hot desert in the world, stretching across 9.2 million square kilometers in North Africa. It experiences extreme diurnal temperature swings from 50 degrees Celsius during the day to freezing nights. The trade winds generate massive sand dunes known as ergs, while solar radiation creates unique atmospheric convection currents.',
    clauses: [
      {
        id: 'c-1',
        startTime: 0,
        endTime: 8,
        text: 'The Sahara is the largest hot desert in the world, stretching across 9.2 million square kilometers in North Africa.',
        context: 'Geographic location and expanse of Sahara desert',
        emotion: 'Explanatory',
        speed: 'Normal',
        visualOverlay: 'Animated Map',
        overlayDetails: 'Satellite zoom to Africa continent, highlight 9.2M km² region in glowing amber vector boundary.',
        brollPrompt: 'Cinematic drone flyover over golden Sahara sand dunes during sunrise',
        cameraDirective: 'Smooth Slow Zoom In on North Africa',
        effects: ['Animated Arrow', 'Highlight Ring', 'Infographic Counter'],
        active: true,
      },
      {
        id: 'c-2',
        startTime: 8,
        endTime: 18,
        text: 'It experiences extreme diurnal temperature swings from 50 degrees Celsius during the day to freezing nights.',
        context: 'Extreme diurnal weather variations and thermal dynamics',
        emotion: 'Dramatic',
        speed: 'Normal',
        visualOverlay: 'Infographic Chart',
        overlayDetails: 'Thermal gauge animating from 50°C red sun indicator down to 0°C ice crystal gauge.',
        brollPrompt: 'Time-lapse of desert sky transitioning from blazing sun to starry freezing night',
        cameraDirective: 'Dynamic Jump Cut to split-screen weather monitor',
        effects: ['Laser Pointer', 'Particle Trail'],
        active: true,
      },
      {
        id: 'c-3',
        startTime: 18,
        endTime: 30,
        text: 'The trade winds generate massive sand dunes known as ergs, while solar radiation creates unique atmospheric convection currents.',
        context: 'Aeolian wind erosion and solar atmospheric convection',
        emotion: 'Enthusiastic',
        speed: 'Normal',
        visualOverlay: 'Satellite View',
        overlayDetails: '3D vector wind flow lines blowing west across dune topography with atmospheric convection cycles.',
        brollPrompt: 'Close-up slow motion sand grain ripples blowing under heavy wind',
        cameraDirective: 'Pan Right along wind trajectory',
        effects: ['Animated Arrow', 'Particle Trail'],
        active: true,
      },
    ],
    tracks: [
      { id: 'tr-video', name: 'Webcam / Main Video', type: 'video', locked: false, hidden: false, color: 'bg-indigo-600' },
      { id: 'tr-audio', name: 'Voiceover Audio (48kHz)', type: 'audio', locked: false, hidden: false, color: 'bg-emerald-600' },
      { id: 'tr-semantic', name: 'AI Semantic Overlays™', type: 'overlay', locked: false, hidden: false, color: 'bg-amber-500' },
      { id: 'tr-broll', name: 'AI B-Roll Footage', type: 'broll', locked: false, hidden: false, color: 'bg-purple-600' },
      { id: 'tr-subtitle', name: 'Dynamic Subtitles', type: 'subtitle', locked: false, hidden: false, color: 'bg-cyan-500' },
      { id: 'tr-sfx', name: 'Ambient Sound FX', type: 'sfx', locked: false, hidden: false, color: 'bg-rose-500' },
    ],
    items: [
      { id: 'i-1', trackId: 'tr-video', startTime: 0, duration: 30, label: 'Presenter Video Track', type: 'webcam', content: 'Speaker camera feed' },
      { id: 'i-2', trackId: 'tr-audio', startTime: 0, duration: 30, label: 'Voice Recording', type: 'mic', content: 'Clean microphone stream' },
      { id: 'i-3', trackId: 'tr-semantic', startTime: 0, duration: 8, label: '🗺️ Animated Map: Africa Zoom & 9.2M km²', type: 'map', content: 'North Africa highlight' },
      { id: 'i-4', trackId: 'tr-semantic', startTime: 8, duration: 10, label: '🌡️ Temperature Gauge 50°C -> 0°C', type: 'chart', content: 'Diurnal range' },
      { id: 'i-5', trackId: 'tr-semantic', startTime: 18, duration: 12, label: '💨 Trade Winds & Erg Vector Lines', type: 'satellite', content: 'Aeolian dynamics' },
      { id: 'i-6', trackId: 'tr-subtitle', startTime: 0, duration: 30, label: 'AI Subtitles (Synchronized)', type: 'sub', content: 'Live captions' },
      { id: 'i-7', trackId: 'tr-sfx', startTime: 0, duration: 30, label: 'Desert Wind Ambient Audio', type: 'sfx', content: 'Wind soundscape' },
    ],
  },
  {
    id: 'proj-python-02',
    title: 'Python Data Structures & Binary Search Trees',
    discipline: 'Programming & Software Architecture',
    duration: 45,
    createdAt: '2026-08-04',
    engagementScore: 91,
    language: 'English',
    transcript:
      'In Python, a Binary Search Tree guarantees logarithm search complexity of Big O of log N when balanced. Each node stores a value, a left child pointer for smaller values, and a right child pointer for greater values.',
    clauses: [
      {
        id: 'c-py1',
        startTime: 0,
        endTime: 12,
        text: 'In Python, a Binary Search Tree guarantees logarithm search complexity of Big O of log N when balanced.',
        context: 'Algorithmic time complexity and BST tree structure',
        emotion: 'Explanatory',
        speed: 'Normal',
        visualOverlay: 'Code Snippet',
        overlayDetails: 'class TreeNode:\n    def __init__(self, val=0):\n        self.val = val\n        self.left = None\n        self.right = None',
        brollPrompt: 'Abstract glowing network node graph with logarithmic curve overlay',
        cameraDirective: 'Smooth Slow Zoom In on tree root node',
        effects: ['Highlight Ring', 'Laser Pointer'],
        active: true,
      },
    ],
    tracks: [
      { id: 'tr-video', name: 'Webcam Main Video', type: 'video', locked: false, hidden: false, color: 'bg-indigo-600' },
      { id: 'tr-semantic', name: 'AI Code & Flowchart Overlay', type: 'overlay', locked: false, hidden: false, color: 'bg-amber-500' },
    ],
    items: [
      { id: 'i-py1', trackId: 'tr-video', startTime: 0, duration: 45, label: 'IDE Recording + Presenter', type: 'screen', content: 'Code editor screen' },
      { id: 'i-py2', trackId: 'tr-semantic', startTime: 0, duration: 20, label: '💻 Interactive Binary Tree Visualizer', type: 'code', content: 'Syntax code + tree graphic' },
    ],
  },
];

export const MOCK_EDUCATION_ASSETS: EducationAsset[] = [
  {
    id: 'ea-1',
    subject: 'Geography & Climate',
    title: 'North Africa & Sahara Topographic Map',
    type: 'map',
    content: `<svg viewBox="0 0 400 240" class="w-full h-full text-amber-400">
      <path d="M40,30 Q120,20 200,40 T360,60 Q380,140 320,200 T180,210 Q80,180 40,120 Z" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="2" />
      <circle cx="180" cy="110" r="45" fill="rgba(245,158,11,0.3)" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="4" />
      <text x="145" y="115" fill="#fef08a" font-weight="bold" font-size="14">SAHARA DESERT</text>
      <text x="160" y="132" fill="#cbd5e1" font-size="10">9,200,000 km²</text>
      <path d="M90,80 L140,100 M110,150 L160,130" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrow)" />
      <text x="70" y="75" fill="#38bdf8" font-size="9">NE Trade Winds</text>
    </svg>`,
    explanation: 'Interactive vector boundary highlighting the 9.2M km² Sahara desert region with trade wind trajectories.',
    keyTakeaways: ['Diurnal range: 50°C to 0°C', 'Covers 11 countries', 'Aeolian erg formations'],
  },
  {
    id: 'ea-2',
    subject: 'Mathematics & Calculus',
    title: 'Fourier Transform & Harmonic Frequencies',
    type: 'formula',
    content: 'F(\\omega) = \\int_{-\\infty}^{\\infty} f(t) e^{-i \\omega t} dt',
    explanation: 'Decomposes complex continuous signals into constituent sinusoidal frequencies.',
    keyTakeaways: ['Continuous time domain conversion', 'Frequency spectrum analysis', 'Fast Fourier Transform (FFT) algorithmic base'],
  },
  {
    id: 'ea-3',
    subject: 'Programming & Software Architecture',
    title: 'Microservices Async Message Bus Flowchart',
    type: 'code',
    content: `sequenceDiagram
  Client->>API Gateway: POST /api/v1/orders
  API Gateway->>Order Service: Validate Order Payload
  Order Service->>Kafka Event Bus: Publish OrderCreatedEvent
  Kafka Event Bus-->>Inventory Service: Consume Event & Reserve Stock
  Kafka Event Bus-->>Notification Service: Send Confirmation Email`,
    explanation: 'Event-driven architecture diagram for decoupled asynchronous microservices using Kafka.',
    keyTakeaways: ['Zero direct coupling', 'Asynchronous event streaming', 'High fault tolerance'],
  },
  {
    id: 'ea-4',
    subject: 'Physics & Quantum',
    title: 'Schrödinger Wave Equation in 3D Potential Well',
    type: 'formula',
    content: 'i \\hbar \\frac{\\partial}{\\partial t} \\Psi(\\mathbf{r}, t) = \\left[ -\\frac{\\hbar^2}{2m} \\nabla^2 + V(\\mathbf{r}, t) \\right] \\Psi(\\mathbf{r}, t)',
    explanation: 'Describes the quantum wave function evolution of non-relativistic quantum systems.',
    keyTakeaways: ['Probability density function', 'Quantum superposition state', 'Planck constant reduced (ℏ)'],
  },
];
