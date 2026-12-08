import type { MembershipConfig } from '@/types';

export const membershipConfig: MembershipConfig = {
  intro:
    'Joining the ASI Student Chapter connects you with a structured engineering community on campus. Members participate in technical workshops, collaborate on projects, and engage with industry practitioners.',
  eligibility:
    'Open to full-time undergraduate and postgraduate students enrolled at [College Name Placeholder] across engineering and allied technical disciplines.',
  benefits: [
    {
      title: 'Hands-On Technical Labs',
      description:
        '[Placeholder] Priority access to hardware prototyping labs, EDA bootcamps, and guided software workshops.',
      icon: 'terminal',
      isPlaceholder: true,
    },
    {
      title: 'Industry & Alumni Access',
      description:
        '[Placeholder] Direct interaction with visiting engineers, technical speakers, and alumni mentors.',
      icon: 'briefcase',
      isPlaceholder: true,
    },
    {
      title: 'Collaborative Project Teams',
      description:
        '[Placeholder] Join multidisciplinary build teams for design sprints, competitions, and campus solutions.',
      icon: 'users',
      isPlaceholder: true,
    },
    {
      title: 'Certification & Recognition',
      description:
        '[Placeholder] Official participation records for workshops, technical contributions, and committee roles.',
      icon: 'award',
      isPlaceholder: true,
    },
    {
      title: 'Technical Resources',
      description:
        '[Placeholder] Access to curated study guides, lab manuals, and starter repositories maintained by the chapter.',
      icon: 'book',
      isPlaceholder: true,
    },
    {
      title: 'Leadership Pathways',
      description:
        '[Placeholder] Opportunities to coordinate events, mentor juniors, and serve as future office bearers.',
      icon: 'compass',
      isPlaceholder: true,
    },
  ],
  steps: [
    {
      step: 1,
      title: 'Understand Requirements',
      description: 'Review eligibility criteria and chapter expectations for active participation.',
    },
    {
      step: 2,
      title: 'Review Information',
      description: 'Prepare your institutional email, academic department, and current year details.',
    },
    {
      step: 3,
      title: 'Complete Form',
      description: 'Fill in all required fields accurately in the membership application form below.',
    },
    {
      step: 4,
      title: 'Submit Application',
      description: 'Send your application through the official chapter registration channel.',
    },
    {
      step: 5,
      title: 'Follow Official Instructions',
      description: 'Watch your email for verification, orientation dates, and onboarding steps.',
    },
  ],
  // Uncomment and fill in once official chapter membership fee details are confirmed:
  // feeInfo: {
  //   amount: '₹[Amount]',
  //   period: 'Per Academic Year',
  //   notes: '[Payment instructions placeholder]',
  // },
  feeInfo: undefined,
  categories: ['Student Member (Annual)', 'Student Volunteer / Working Group'],
  privacyNotice:
    'I confirm that the information provided is accurate and consent to the ASI Student Chapter using these details solely for membership processing and official chapter communications.',
};
