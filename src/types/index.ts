export type EventStatus = 'open' | 'closed' | 'completed' | 'upcoming';

export type EventCategory =
  | 'Workshop'
  | 'Seminar'
  | 'Technical Activity'
  | 'Competition'
  | 'Industry Visit';

export interface EventScheduleItem {
  time: string;
  title: string;
  speaker?: string;
  description?: string;
}

export interface ChapterEvent {
  slug: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: EventCategory;
  status: EventStatus;
  bannerImage: string;
  bannerAlt: string;
  shortDescription: string;
  overview: string;
  objectives: string[];
  agenda: EventScheduleItem[];
  registrationInstructions: string;
  registrationUrl?: string;
  highlights?: string[];
  galleryCategory?: GalleryCategory;
  relatedPhotos?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  isPast: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Events'
  | 'Workshops'
  | 'Seminars'
  | 'Technical Activities'
  | 'Competitions'
  | 'Celebrations';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  date: string;
  aspect: 'landscape' | 'portrait' | 'square';
  width: number;
  height: number;
}

export type CommitteeGroupKey =
  | 'facultyCoordinator'
  | 'chapterAdvisor'
  | 'officeBearers'
  | 'coordinators'
  | 'otherMembers';

export interface CommitteeMember {
  id: string;
  name: string;
  designation: string;
  departmentAndYear: string;
  group: CommitteeGroupKey;
  photo?: string;
  bio?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface HighlightStat {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface PartnerLogo {
  name: string;
  logoSrc: string;
  url?: string;
}

export interface SiteConfig {
  chapterName: string;
  shortName: string;
  asiFullForm: string;
  institutionName: string;
  city: string;
  establishedYear: string;
  tagline: string;
  systemStatusLine: string;
  heroHeadline: string;
  heroDescription: string;
  officialEmail: string;
  logoSrc?: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    github?: string;
    website?: string;
  };
  quickFacts: QuickFact[];
  highlights: HighlightStat[];
  partners: PartnerLogo[];
  about: {
    whatIsAsi: string;
    whatIsChapter: string;
    vision: string;
    mission: string;
    studentBenefits: string;
    whyJoin: string[];
    objectives: {
      title: string;
      description: string;
      icon: 'cpu' | 'building' | 'network' | 'wrench' | 'lightbulb' | 'graduation';
    }[];
    timeline?: {
      year: string;
      title: string;
      description: string;
    }[];
  };
}

export interface MembershipBenefit {
  title: string;
  description: string;
  icon: 'award' | 'briefcase' | 'users' | 'terminal' | 'book' | 'compass';
  isPlaceholder?: boolean;
}

export interface MembershipStep {
  step: number;
  title: string;
  description: string;
}

export interface MembershipConfig {
  intro: string;
  eligibility: string;
  benefits: MembershipBenefit[];
  steps: MembershipStep[];
  feeInfo?: {
    amount: string;
    period: string;
    notes: string;
  };
  categories: string[];
  privacyNotice: string;
}

export interface RegistrationPayload {
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  department: string;
  academicYear: string;
  membershipCategory?: string;
  additionalInfo?: string;
  website?: string; // honeypot
}

export interface RegistrationResult {
  ok: boolean;
  message: string;
  mode: 'api' | 'external' | 'unconfigured';
  redirectUrl?: string;
}
