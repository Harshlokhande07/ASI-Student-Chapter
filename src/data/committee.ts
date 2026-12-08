import type { CommitteeGroupKey, CommitteeMember } from '@/types';

export const committeeGroupOrder: {
  key: CommitteeGroupKey;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'facultyCoordinator',
    title: 'Faculty Coordinator',
    subtitle: 'Academic oversight and institutional guidance for the chapter.',
  },
  {
    key: 'chapterAdvisor',
    title: 'Chapter Advisor',
    subtitle: 'Strategic mentorship and alignment with parent ASI standards.',
  },
  {
    key: 'officeBearers',
    title: 'Office Bearers',
    subtitle: 'Student leadership managing chapter operations, records, and finance.',
  },
  {
    key: 'coordinators',
    title: 'Coordinators',
    subtitle: 'Leads driving technical workshops, events, and member engagement.',
  },
  {
    key: 'otherMembers',
    title: 'Core Committee Members',
    subtitle: 'Supporting leads across logistics, design, and outreach.',
  },
];

export const committeeMembers: CommitteeMember[] = [
  {
    id: 'fc-01',
    name: '[Faculty Coordinator Name]',
    designation: 'Faculty Coordinator',
    departmentAndYear: '[Department Placeholder] • Faculty',
    group: 'facultyCoordinator',
    bio: '[Placeholder bio: Guides chapter academic initiatives, laboratory access, and institutional coordination.]',
  },
  {
    id: 'ca-01',
    name: '[Chapter Advisor Name]',
    designation: 'Chapter Advisor',
    departmentAndYear: '[Department / Industry Affiliation Placeholder]',
    group: 'chapterAdvisor',
    bio: '[Placeholder bio: Advises student office bearers on technical programming and industry partnerships.]',
  },
  {
    id: 'ob-01',
    name: '[President Name Placeholder]',
    designation: 'President',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'officeBearers',
    bio: '[Placeholder bio: Leads overall chapter strategy, external relations, and annual technical calendar.]',
  },
  {
    id: 'ob-02',
    name: '[Vice President Name Placeholder]',
    designation: 'Vice President',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'officeBearers',
    bio: '[Placeholder bio: Coordinates cross-committee execution and member onboarding.]',
  },
  {
    id: 'ob-03',
    name: '[Secretary Name Placeholder]',
    designation: 'Secretary',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'officeBearers',
    bio: '[Placeholder bio: Manages official documentation, meeting minutes, and chapter communications.]',
  },
  {
    id: 'ob-04',
    name: '[Joint Secretary Name Placeholder]',
    designation: 'Joint Secretary',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'officeBearers',
    bio: '[Placeholder bio: Assists with scheduling, attendance records, and inter-department outreach.]',
  },
  {
    id: 'ob-05',
    name: '[Treasurer Name Placeholder]',
    designation: 'Treasurer',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'officeBearers',
    bio: '[Placeholder bio: Oversees event budgeting, resource procurement, and financial transparency.]',
  },
  {
    id: 'coord-01',
    name: '[Technical Coordinator Name]',
    designation: 'Technical Coordinator',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'coordinators',
    bio: '[Placeholder bio: Curates hands-on workshops, hardware kits, and peer study tracks.]',
  },
  {
    id: 'coord-02',
    name: '[Event Coordinator Name]',
    designation: 'Event Coordinator',
    departmentAndYear: '[Department Placeholder] • [Year Placeholder]',
    group: 'coordinators',
    bio: '[Placeholder bio: Plans venue logistics, speaker hosting, and seminar execution.]',
  },
];
