import type { ChapterEvent } from '@/types';

export const eventsData: ChapterEvent[] = [
  {
    slug: 'embedded-systems-prototyping-lab',
    title: 'Embedded Systems & Hardware Prototyping Lab',
    date: '[Date Placeholder — Upcoming Term]',
    time: '10:00 AM – 04:00 PM',
    venue: '[Electronics & Instrumentation Lab, Block Placeholder]',
    category: 'Workshop',
    status: 'open',
    bannerImage: '/placeholders/event-workshop.svg',
    bannerAlt: 'Placeholder technical schematic for Embedded Systems Workshop',
    shortDescription:
      'A full-day hands-on lab covering microcontroller interfacing, sensor calibration, and serial telemetry.',
    overview:
      'This structured workshop introduces participants to practical hardware-software integration. Students will work in pairs to wire sensors, configure firmware timers, and stream live telemetry to a host workstation.',
    objectives: [
      'Understand GPIO, I2C, and UART communication protocols in practice.',
      'Build a working sensor-to-serial telemetry pipeline from schematic to code.',
      'Learn basic debugging with logic analyzers and multimeters.',
    ],
    agenda: [
      {
        time: '10:00 AM',
        title: 'Check-In & Hardware Kit Distribution',
        description: 'Team pairing and workstation setup.',
      },
      {
        time: '10:30 AM',
        title: 'Architecture & Pinout Briefing',
        speaker: '[Speaker Placeholder]',
        description: 'Overview of microcontroller peripherals and safety guidelines.',
      },
      {
        time: '12:00 PM',
        title: 'Guided Lab: Sensor Interfacing',
        description: 'Reading analog and digital transducers with calibrated output.',
      },
      {
        time: '02:30 PM',
        title: 'Mini Build & Live Verification',
        description: 'Teams demonstrate working telemetry streams and review edge cases.',
      },
    ],
    registrationInstructions:
      'Registration is open to all undergraduate students. Seats are limited by lab bench capacity. Bring a laptop with a USB port.',
    // Set a real registration link here when ready, or leave undefined to show disabled state
    registrationUrl: undefined,
    isPast: false,
  },
  {
    slug: 'industry-systems-engineering-seminar',
    title: 'Systems Engineering in Modern Industry',
    date: '[Date Placeholder — Next Month]',
    time: '02:00 PM – 04:30 PM',
    venue: '[Main Seminar Hall, Institution Placeholder]',
    category: 'Seminar',
    status: 'upcoming',
    bannerImage: '/placeholders/event-seminar.svg',
    bannerAlt: 'Placeholder technical diagram for Systems Engineering Seminar',
    shortDescription:
      'An interactive technical talk exploring how engineering teams take requirements from architecture to validation.',
    overview:
      'Bridging academic theory and industrial delivery requires disciplined systems thinking. This seminar walks through requirement decomposition, interface control, and verification strategies used in real engineering organizations.',
    objectives: [
      'Learn how large engineering projects manage interfaces and trade-offs.',
      'Understand validation, testing, and failure-mode analysis workflows.',
      'Engage in a live Q&A with visiting practitioners.',
    ],
    agenda: [
      {
        time: '02:00 PM',
        title: 'Welcome & Chapter Briefing',
        description: 'Introduction to the ASI Student Chapter semester calendar.',
      },
      {
        time: '02:15 PM',
        title: 'Keynote: From Requirements to Verified Hardware',
        speaker: '[Industry Speaker Placeholder]',
        description: 'Case study walkthrough and lessons from production.',
      },
      {
        time: '03:45 PM',
        title: 'Open Q&A and Networking',
        description: 'Student questions on internships, portfolios, and domain skills.',
      },
    ],
    registrationInstructions:
      'Registration details will be announced on the chapter notice board and official portal.',
    registrationUrl: undefined,
    isPast: false,
  },
  {
    slug: 'annual-engineering-design-sprint',
    title: 'Annual Engineering Design Sprint',
    date: '[Date Placeholder — Semester End]',
    time: '09:00 AM – 06:00 PM',
    venue: '[Innovation Center, Institution Placeholder]',
    category: 'Competition',
    status: 'closed',
    bannerImage: '/placeholders/event-hackathon.svg',
    bannerAlt: 'Placeholder geometric emblem for Engineering Design Sprint',
    shortDescription:
      'A team-based problem-solving sprint challenging students to design, document, and pitch a practical engineering prototype.',
    overview:
      'Teams of 3–4 students tackle curated problem statements spanning automation, sustainability, and campus infrastructure. Submissions are evaluated on technical feasibility, clarity of design, and prototype demonstration.',
    objectives: [
      'Apply rapid prototyping and engineering trade-off analysis under time constraints.',
      'Produce concise system architecture documentation.',
      'Present technical solutions to a panel of faculty and industry reviewers.',
    ],
    agenda: [
      {
        time: '09:00 AM',
        title: 'Problem Statement Release',
        description: 'Tracks announced and mentor office hours begin.',
      },
      {
        time: '01:00 PM',
        title: 'Mid-Sprint Design Review',
        description: 'Short checkpoint with technical mentors.',
      },
      {
        time: '04:30 PM',
        title: 'Final Demos & Jury Evaluation',
        description: '5-minute live demonstration and Q&A per team.',
      },
    ],
    registrationInstructions:
      'Registrations for this cohort are currently closed. Watch this space for the next cycle.',
    registrationUrl: undefined,
    isPast: false,
  },
  {
    slug: 'chapter-orientation-and-tech-showcase',
    title: 'Chapter Orientation & Technical Showcase',
    date: '[Past Date Placeholder]',
    time: '11:00 AM – 01:30 PM',
    venue: '[Auditorium Placeholder]',
    category: 'Technical Activity',
    status: 'completed',
    bannerImage: '/placeholders/gallery-1.svg',
    bannerAlt: 'Placeholder visual for Chapter Orientation and Technical Showcase',
    shortDescription:
      'Welcoming new student members with live project demonstrations, committee introductions, and roadmap briefings.',
    overview:
      'The orientation introduced incoming students to the mission of the ASI Student Chapter, showcased senior student builds, and opened sign-ups for technical working groups.',
    objectives: [
      'Introduce the parent ASI organization and campus chapter structure.',
      'Showcase active student-led engineering projects.',
      'Onboard new members into technical and event committees.',
    ],
    agenda: [
      {
        time: '11:00 AM',
        title: 'Inaugural Address',
        speaker: '[Faculty Coordinator Placeholder]',
        description: 'Chapter vision and academic alignment.',
      },
      {
        time: '11:45 AM',
        title: 'Student Project Demos',
        description: 'Live walkthroughs of hardware and software builds.',
      },
    ],
    registrationInstructions: 'This event has concluded.',
    highlights: [
      '90+ student attendees across 4 engineering departments',
      '6 live student hardware/software demonstrations',
      'Launched 3 semester technical working groups',
    ],
    galleryCategory: 'Events',
    relatedPhotos: [
      {
        src: '/placeholders/gallery-1.svg',
        alt: 'Placeholder photo from orientation session',
        caption: '[Placeholder] Orientation keynote and roadmap briefing',
      },
      {
        src: '/placeholders/gallery-3.svg',
        alt: 'Placeholder photo of student project table',
        caption: '[Placeholder] Student project demonstration booth',
      },
    ],
    isPast: true,
  },
  {
    slug: 'pcb-design-and-fabrication-bootcamp',
    title: 'PCB Design & Fabrication Bootcamp',
    date: '[Past Date Placeholder]',
    time: '09:30 AM – 04:30 PM',
    venue: '[CAD & Electronics Lab Placeholder]',
    category: 'Workshop',
    status: 'completed',
    bannerImage: '/placeholders/event-workshop.svg',
    bannerAlt: 'Placeholder visual for PCB Design Bootcamp',
    shortDescription:
      'Introductory bootcamp on schematic capture, two-layer PCB routing, and design rule checks.',
    overview:
      'Participants learned how to translate breadboard circuits into manufacturable two-layer printed circuit boards using open-source EDA tools, complete with Gerber generation and BOM preparation.',
    objectives: [
      'Create clean, annotated schematics with standard library footprints.',
      'Route power and signal traces following basic DRC guidelines.',
      'Export manufacturing-ready Gerber and drill files.',
    ],
    agenda: [
      {
        time: '09:30 AM',
        title: 'Schematic Capture Fundamentals',
        description: 'Symbols, nets, and electrical rule checks.',
      },
      {
        time: '01:30 PM',
        title: 'Board Layout & Gerber Export',
        description: 'Component placement, copper pours, and fabrication checks.',
      },
    ],
    registrationInstructions: 'This event has concluded.',
    highlights: [
      '40+ participants completed a full two-layer board layout',
      'Open-source EDA workflow templates shared with all attendees',
    ],
    galleryCategory: 'Workshops',
    relatedPhotos: [
      {
        src: '/placeholders/gallery-2.svg',
        alt: 'Placeholder photo of PCB layout lab',
        caption: '[Placeholder] Participants routing two-layer boards',
      },
    ],
    isPast: true,
  },
];
