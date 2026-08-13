export interface Differentiator {
  title: string;
  description: string;
  icon: string;
}

export const differentiators: Differentiator[] = [
  {
    title: 'Always Available',
    description:
      '24×7 support across regular, night and weekend requirements.',
    icon: 'bi-clock-fill',
  },
  {
    title: 'Experienced Reporting',
    description:
      'Radiology reporting supported by experienced professionals.',
    icon: 'bi-person-badge-fill',
  },
  {
    title: 'Faster Clinical Decisions',
    description: 'Timely reporting helps physicians act on imaging findings.',
    icon: 'bi-arrow-up-right-circle-fill',
  },
  {
    title: 'Flexible Coverage',
    description:
      'Support during nights, weekends, holidays and periods of limited in-house availability.',
    icon: 'bi-calendar-check-fill',
  },
  {
    title: 'Second Opinions',
    description:
      'Additional expert perspectives when cases require further review.',
    icon: 'bi-patch-question-fill',
  },
  {
    title: 'Subspecialty Access',
    description:
      'Specialized reporting support in Neurology and Oncology, along with subspecialist opinion from London, UK.',
    icon: 'bi-diagram-3-fill',
  },
];