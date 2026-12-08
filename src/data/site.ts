import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  chapterName: 'ASI Student Chapter — [College Name Placeholder]',
  shortName: 'ASI Chapter',
  asiFullForm: '[ASI Full Form / Parent Organization Placeholder]',
  institutionName: '[College / Institution Name Placeholder]',
  city: '[City Placeholder]',
  establishedYear: '[Year]',
  tagline: 'Advancing engineering practice, technical inquiry, and student-led innovation.',
  systemStatusLine: 'SYS.STATUS // CHAPTER PORTAL ACTIVE • EST. [YEAR] • [INSTITUTION CODE]',
  heroHeadline: 'Engineering Curiosity Into Real-World Capability.',
  heroDescription:
    'The official student chapter of [ASI Full Form Placeholder] at [College Name Placeholder], connecting students with hands-on technical workshops, industry mentors, and collaborative engineering.',
  officialEmail: 'chapter-contact@example.edu',
  // Set logoSrc to '/logo.svg' or '/logo.png' when the official chapter logo is ready.
  logoSrc: undefined,
  socialLinks: {
    // Replace with verified chapter URLs; unset links are automatically hidden.
    linkedin: undefined,
    instagram: undefined,
    github: undefined,
    website: undefined,
  },
  quickFacts: [
    { label: 'Institution', value: '[College Name Placeholder]' },
    { label: 'Established', value: '[Est. Year Placeholder]' },
    { label: 'Next Event', value: 'Embedded Systems Lab' },
    { label: 'Membership', value: 'Applications Pending' },
  ],
  highlights: [
    {
      label: 'Active Members',
      value: 120,
      suffix: '+',
      description: '[Placeholder count] Student engineers across departments',
    },
    {
      label: 'Events Hosted',
      value: 18,
      suffix: '+',
      description: '[Placeholder count] Technical sessions & chapter meets',
    },
    {
      label: 'Hands-On Workshops',
      value: 12,
      description: '[Placeholder count] Lab-driven hardware & software modules',
    },
    {
      label: 'Technical Activities',
      value: 24,
      suffix: '+',
      description: '[Placeholder count] Build sprints, demos & peer reviews',
    },
    {
      label: 'Industry Interactions',
      value: 9,
      description: '[Placeholder count] Expert talks & plant/lab visits',
    },
  ],
  // Add partner logo objects here once confirmed; marquee renders automatically when non-empty.
  partners: [],
  about: {
    whatIsAsi:
      '[ASI Full Form Placeholder] is a professional society dedicated to advancing engineering knowledge, technical standards, and interdisciplinary collaboration across academia and industry.',
    whatIsChapter:
      'The ASI Student Chapter at [College Name Placeholder], [City Placeholder] serves as the campus hub for technical learning, peer mentorship, and applied engineering projects.',
    vision:
      'To cultivate a community of technically grounded, ethically responsible student engineers prepared to solve real-world systems challenges.',
    mission:
      'To bridge classroom fundamentals and industry practice through structured workshops, technical seminars, collaborative builds, and professional networking.',
    studentBenefits:
      'Members gain structured exposure to applied engineering tools, direct interaction with practitioners, leadership experience in organizing technical programs, and a supportive peer network.',
    whyJoin: [
      'Participate in hands-on workshops led by faculty, alumni, and industry engineers.',
      'Collaborate on multidisciplinary hardware and software prototypes.',
      'Build organizational and technical communication skills within chapter committees.',
      'Connect with a broader professional network under the parent ASI body.',
    ],
    objectives: [
      {
        title: 'Technical Knowledge',
        description:
          'Deepen core engineering understanding beyond coursework through applied sessions and guided study groups.',
        icon: 'cpu',
      },
      {
        title: 'Industry Interaction',
        description:
          'Host practitioners, alumni engineers, and domain specialists to share real production workflows and career insights.',
        icon: 'building',
      },
      {
        title: 'Peer & Alumni Networking',
        description:
          'Create lasting connections across academic batches, departments, and partner student chapters.',
        icon: 'network',
      },
      {
        title: 'Workshops & Seminars',
        description:
          'Deliver practical, tool-focused labs covering embedded systems, instrumentation, software, and system design.',
        icon: 'wrench',
      },
      {
        title: 'Innovation & Collaboration',
        description:
          'Encourage student teams to prototype, test, and present original engineering solutions.',
        icon: 'lightbulb',
      },
      {
        title: 'Student Development',
        description:
          'Develop documentation habits, project management discipline, and technical leadership.',
        icon: 'graduation',
      },
    ],
    timeline: [
      {
        year: '[Year 1]',
        title: 'Chapter Charter & Inauguration',
        description:
          '[Placeholder milestone] Formal establishment of the ASI Student Chapter at [College Name Placeholder] with founding faculty and student coordinators.',
      },
      {
        year: '[Year 2]',
        title: 'First Annual Technical Symposium',
        description:
          '[Placeholder milestone] Launched flagship workshop series and inter-departmental engineering showcase.',
      },
      {
        year: 'Present',
        title: 'Expanding Technical Tracks',
        description:
          '[Placeholder milestone] Running recurring lab sessions, industry dialogues, and student mentorship cohorts.',
      },
    ],
  },
};
