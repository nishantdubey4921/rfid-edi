import type {
  BudgetComponentItem,
  FutureScopeItem,
  LiteratureSurveyEntry,
  MethodologyStep,
  ProgressReviewSection,
  ReferenceCitation,
  TeamMember,
} from '../types';

export const PROJECT_META = {
  shortName: 'Vibra-Guide',
  shortCode: 'VGSS',
  fullTitle: 'Vibra-Guide (Spot-Sense): An RFID-Based Smart Tourist Guidance System',
  tagline: 'Spot-accurate audio and vibration guidance triggered by passive RFID tags.',
  institution: 'Vishwakarma Institute of Technology, Pune',
  department: 'DESH',
  semester: 'Semester 1',
  formRef: 'FF No. 180',
  formDate: '05/02/2026',
  review1Date: '16/11/2026',
  course: 'Engineering Design & Innovation (EDI)',
  projectArea: 'Tourism, microcontroller, RFID, automation, Android app development',
  academicYear: 'AY 2026-27',
  group: 'Group 11, CS-AIML-C',
  guide: 'Mrs. Sharda Tanpure',
  statusLine: 'Research & design complete · Hardware prototype not built yet',
};

export const ABOUT_CONTENT = {
  problemStatement:
    'Visitors at tourist spots and museums depend heavily on human guides, who are often available only at fixed times and for groups. Pre-recorded audio guides exist, but static narration is not interactive and does not respond to where the visitor is standing.',
  solutionSummary:
    'Vibra-Guide (Spot-Sense) places a unique RFID tag at each attraction. A handheld or wearable reader detects the tag, and the tag ID retrieves text, images, directions, or audio narration for that exact spot while vibration and audio feedback tell the visitor a spot has been reached.',
  objectives: [
    'Study existing RFID-based tourist and museum guide systems.',
    'Design a low-cost system that identifies a spot through a unique RFID tag.',
    'Deliver location-relevant content (text, audio, directions) automatically using the tag ID.',
    'Add vibration and audio feedback through a handheld or wearable device.',
    'Test the prototype for correct tag reads, response delay, usable distance, and battery use.',
  ],
  researchGap: {
    existing:
      'The RFID guides reviewed mainly give audio or display output, and personalized mobile guides depend on a smartphone rather than a dedicated low-cost RFID device.',
    proposed:
      'Vibra-Guide (Spot-Sense) proposes combining tactile vibration feedback with audio narration inside a low-cost wearable or handheld reader built around an Arduino- or ESP32-class microcontroller.',
    points: [
      'None of the reviewed RFID guides combines vibration and audio feedback in a low-cost wearable or handheld device to signal that a spot has been reached.',
      'Personalized mobile guides depend on a smartphone; a dedicated low-cost RFID device is not addressed.',
      'Practical issues are noted but not solved: read range, tag-reader compatibility, tag orientation, interference from nearby materials, and carrying or wearing a reader.',
    ],
  },
  compatibilityNote:
    'Passive RFID tags are read by a compatible RFID reader module. Standard phone NFC is not assumed to read every RFID tag type.',
  keywords: [
    'Radio Frequency Identification (RFID)',
    'Smart tourism',
    'RFID tag',
    'RFID reader',
    'Tourist guide',
    'Wearable device',
    'Location-aware information',
  ],
};

export const LITERATURE_SURVEY: LiteratureSurveyEntry[] = [
  {
    number: 'i',
    title: 'RFID based Intelligent Guide for Tourist',
    authorsAndYear: 'Santosh Giri, Akshay Eklare (2021)',
    summary:
      'An RFID-based museum guide that detects nearby exhibits through RFID tags and plays recorded audio descriptions on a handheld device. Relies on audio output alone.',
  },
  {
    number: 'ii',
    title: 'Spatiotemporal Patterns of Tourist Flow in Beijing and Their Influencing Factors',
    authorsAndYear: 'Dandan Gu, Lei Kong, Jinlian Shi (2025)',
    summary:
      'Studies tourist travel patterns, identifies popular destinations, and examines how government policies, online searches, and nearby attractions influence tourist movement.',
  },
  {
    number: 'iii',
    title: 'Wearable Devices and Data Sharing in the US',
    authorsAndYear: 'Lovedeep S. Dhingra, Aline F. Pedroso, Arya Aminorroaya (2026)',
    summary:
      'Examines growing adoption of wearable devices and notes that visitors who are comfortable with technology are more likely to use wearables.',
  },
  {
    number: 'iv',
    title: 'RFID based Intelligent Guide for Tourist',
    authorsAndYear: 'Nishant Reddy, IEEE (2021)',
    summary:
      'Detects tags at different locations and provides information through audio and a display so tourists can understand places without a human guide.',
  },
  {
    number: 'v',
    title: 'A mobile personalized tourist guide and its user evaluation',
    authorsAndYear: 'Ernesto Tarantino, Umberto Scafuri (2019)',
    summary:
      'A mobile-based guide that provides personalized routes and recommendations based on the tourist’s interests, time, and location.',
  },
];

export const SYNOPSIS_REFERENCES: ReferenceCitation[] = [
  {
    number: '[1]',
    citation:
      'H.-H. Hsu and H.-T. Liao, “A mobile RFID-based tour system with instant microblogging,” Journal of Computer and System Sciences, vol. 77, no. 4, pp. 720–727, Jul. 2011.',
    doi: '10.1016/j.jcss.2010.02.011',
  },
  {
    number: '[2]',
    citation:
      'I. Satoh, “Design and Implementation of Context-Aware Museum Guide Agents,” IEICE Transactions on Information and Systems, vol. E93-D, no. 4, pp. 789–799, Apr. 2010.',
    doi: '10.1587/transinf.E93.D.789',
  },
  {
    number: '[3]',
    citation:
      '“RFID based Indoor Localization System to Analyze Visitor Behavior in a Museum,” in Proc. IEEE International Conference on RFID Technology and Applications (RFID-TA), 2021.',
    doi: '10.1109/RFID-TA53372.2021.9617265',
  },
  {
    number: '[4]',
    citation:
      'P. H. V. S. Talpa Sai, A. Bhaumik, J. N. Reddy, V. P. A., V. Kambli, and M. Sucharitha, “RFID based Intelligent Guide for Tourist,” Solid State Technology, vol. 64, no. 1, 2021.',
  },
];

export interface FlowStepDetail {
  stepNumber: string;
  id: 'tag' | 'reader' | 'esp32' | 'valid' | 'invalid';
  title: string;
  shortLabel: string;
  role: string;
  detail: string;
  branch?: 'all' | 'valid' | 'invalid';
}

export const FLOW_STEPS: FlowStepDetail[] = [
  {
    stepNumber: '01',
    id: 'tag',
    title: 'Tag in range',
    shortLabel: 'Passive RFID tag',
    role: 'Attraction marker',
    detail:
      'Each heritage spot carries a unique passive RFID tag (for example VG-PN-001). Because passive tags need no battery, they can be placed along rails, plaques, or entry columns.',
    branch: 'all',
  },
  {
    stepNumber: '02',
    id: 'reader',
    title: 'Reader sends ID',
    shortLabel: 'RFID module',
    role: 'Compatible reader input',
    detail:
      'When the handheld or wristband reader moves within its operating range, the compatible RFID module reads the tag’s unique identifier and sends it to the microcontroller.',
    branch: 'all',
  },
  {
    stepNumber: '03',
    id: 'esp32',
    title: 'ESP32 matches ID',
    shortLabel: 'Microcontroller lookup',
    role: 'Local ID validation',
    detail:
      'The Arduino- or ESP32-class microcontroller normalizes the received ID and matches it against the content mapping—represented in this web simulator by handleTagScan(tagId).',
    branch: 'all',
  },
  {
    stepNumber: '04a',
    id: 'valid',
    title: 'Valid ID matched',
    shortLabel: 'Audio + vibration + info',
    role: 'Dual feedback output',
    detail:
      'When a matching record exists, the device triggers a short vibration alert via the motor driver, plays spoken narration in the chosen language, and displays spot details plus directions to the next spot.',
    branch: 'valid',
  },
  {
    stepNumber: '04b',
    id: 'invalid',
    title: 'Unknown ID received',
    shortLabel: 'Clear error message',
    role: 'Safe fallback',
    detail:
      'If the tag ID is missing, malformed, or unregistered, the system avoids playing unrelated narration and displays a clear error message asking the visitor to try a registered spot tag.',
    branch: 'invalid',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Requirement analysis',
    detail:
      'Select monuments or exhibits and define what text, images, audio, and directions each spot should provide.',
  },
  {
    number: '02',
    title: 'RFID selection',
    detail:
      'Choose passive tags and a compatible reader module according to required range, cost, and power needs.',
  },
  {
    number: '03',
    title: 'Tag placement and mapping',
    detail:
      'Place one uniquely identified tag at each spot and create a mapping from tag ID to its content.',
  },
  {
    number: '04',
    title: 'Reader-controller integration',
    detail:
      'Connect the reader module to the Arduino- or ESP32-class microcontroller and pass each read ID to the lookup logic.',
  },
  {
    number: '05',
    title: 'Content and wearable feedback',
    detail:
      'Retrieve spot details from local JSON/SQLite storage or a small backend, paired with audio playback and a vibration motor alert.',
  },
  {
    number: '06',
    title: 'Testing',
    detail:
      'Evaluate correct reads, missed or unintended reads, response delay, usable distance, battery use, and orientation in real surroundings.',
  },
];

export const SOFTWARE_TOOLING = [
  'Arduino IDE using Embedded C/C++ for tag reading and ID matching',
  'Local JSON or SQLite storage (or a small backend) for spot descriptions and audio mapping',
  'Simple Android app or web interface when the chosen reader supports a compatible data connection',
  'Serial Monitor and multimeter planned for hardware bring-up and testing',
];

// Exact bill of materials from VIT FF No. 180 (Page 3), summing to Rs 1,300 - Rs 4,400.
export const BUDGET_COMPONENTS: BudgetComponentItem[] = [
  {
    id: 'rfid-tags',
    name: 'RFID tags / cards (5–10 units)',
    role: 'Unique spot identifiers',
    lowInr: 100,
    highInr: 500,
    notes: 'Passive, battery-free stickers or durable cards placed at each attraction point.',
  },
  {
    id: 'rfid-reader',
    name: 'Compatible RFID reader module',
    role: 'Reads nearby tag IDs',
    lowInr: 200,
    highInr: 800,
    notes: 'Selected to match tag frequency and microcontroller interface; read range to be tested in the enclosure.',
  },
  {
    id: 'microcontroller',
    name: 'Microcontroller / development board',
    role: 'Arduino- or ESP32-class logic',
    lowInr: 300,
    highInr: 700,
    notes: 'Runs tag ID matching, drives vibration alert, and triggers audio or companion display output.',
  },
  {
    id: 'vibration',
    name: 'Vibration motor, driver and wiring',
    role: 'Tactile scan confirmation alert',
    lowInr: 150,
    highInr: 400,
    notes: 'Driven through a transistor or dedicated driver module with connecting leads.',
  },
  {
    id: 'audio',
    name: 'Audio module, speaker and memory',
    role: 'Spoken narration playback',
    lowInr: 250,
    highInr: 700,
    notes: 'Playback module, compact speaker, and local memory for prerecorded narration clips.',
  },
  {
    id: 'battery-enclosure',
    name: 'Battery charging and enclosure / strap',
    role: 'Portable power and housing',
    lowInr: 300,
    highInr: 800,
    notes: 'Battery, charging and protection circuit, plus handheld casing or wearable wrist strap.',
  },
  {
    id: 'software-storage',
    name: 'Software / local storage',
    role: 'Content lookup and companion app',
    lowInr: 0,
    highInr: 500,
    notes: 'Arduino IDE, local JSON/SQLite mapping, or optional small backend for content management.',
  },
];

export const FUTURE_SCOPE_ITEMS: FutureScopeItem[] = [
  {
    id: 'offline-content',
    title: 'Offline content storage',
    summary:
      'Store prerecorded narration clips and multilingual descriptions directly on onboard flash or an SD card so guidance works without cellular coverage.',
    benefit: 'Reliable playback inside thick-walled forts, caves, and crowded courtyards.',
    status: 'Planned',
  },
  {
    id: 'route-map',
    title: 'Interactive route map',
    summary:
      'Pair scanned tags with a simple walking path view highlighting visited attractions and suggested next stops across a heritage precinct.',
    benefit: 'Helps first-time visitors orient themselves between spaced landmarks.',
    status: 'Planned',
  },
  {
    id: 'accessibility',
    title: 'Accessibility options',
    summary:
      'Add configurable vibration patterns, slower narration speed, tactile button markers, and high-contrast companion text for diverse visitor needs.',
    benefit: 'Extends independent exploration for visually impaired and hard-of-hearing guests.',
    status: 'Planned',
  },
  {
    id: 'compact-wearable',
    title: 'Compact wearable form factor',
    summary:
      'Move from breadboard modules to a smaller custom PCB and lightweight wrist-worn casing once functional testing succeeds.',
    benefit: 'Hands-free comfort during longer heritage walks.',
    status: 'Planned',
  },
  {
    id: 'family-bands',
    title: 'Family-linked bands',
    summary:
      'Explore low-power pairing so groups or families using multiple bands receive subtle alerts when someone scans a new zone or falls behind.',
    benefit: 'Practical coordination during school trips and family visits.',
    status: 'Planned',
  },
  {
    id: 'visitor-analytics',
    title: 'Privacy-preserving visitor-flow analytics',
    summary:
      'Count anonymized tag scans per spot—without storing personal identity—to help site custodians understand peak crowding windows.',
    benefit: 'Supports crowd planning without collecting personal tourist data.',
    status: 'Planned',
  },
];

export const PROGRESS_REVIEWS: ProgressReviewSection[] = [
  {
    id: 'review-1',
    label: 'Review 1',
    schedule: 'Mid semester',
    date: '16/11/2026',
    status: 'Completed (research & planning)',
    summary:
      'The research and planning phase is complete; hardware implementation has not started yet.',
    items: [
      'Topic Vibra-Guide (Spot-Sense) finalized and project synopsis prepared.',
      'Literature review of five research papers completed.',
      'System concept and tag-lookup algorithm flow designed.',
      'Component, software tool, and estimated budget list prepared.',
    ],
    inProgress: [
      'Finalizing exact controller (Arduino/ESP32) and RFID reader module.',
      'Choosing demo spots and content for each stop.',
      'Studying tag-reader compatibility and expected read range.',
    ],
  },
  {
    id: 'review-2',
    label: 'Review 2',
    schedule: 'End of semester',
    status: 'Pending',
    summary: 'Hardware procurement, prototype build, and field evaluation planned next.',
    items: [
      'Procure the RFID tags, compatible reader, and controller.',
      'Build a basic tag-read prototype.',
      'Add audio and vibration feedback.',
      'Test correct and missed reads, response delay, usable distance, and battery use.',
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Mohit Sharma', focus: 'System Architecture & ESP32 Planning' },
  { name: 'Muhammed Kaif', focus: 'RFID Integration Research' },
  { name: 'Mohammad Shoib Khan', focus: 'Audio & Multilingual Flow Design' },
  { name: 'Mohit Girase', focus: 'Hardware & Power Budgeting' },
  { name: 'Aman Momin', focus: 'Interface & Prototype Simulation' },
];
