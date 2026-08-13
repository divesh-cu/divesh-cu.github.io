export interface Subspecialty {
  title: string;
  description: string;
  icon: string;
}

export const subspecialties: Subspecialty[] = [
  {
    title: 'Neurology',
    description:
      'Sub-specialty reporting in Neurology, handled by radiologists with expertise in this field.',
    icon: 'bi-bezier2',
  },
  {
    title: 'Oncology',
    description:
      'Sub-specialty reporting in Oncology, handled by radiologists with expertise in this field.',
    icon: 'bi-heart-pulse-fill',
  },
  {
    title: 'Subspecialist Opinion from London, UK',
    description:
      'Access to additional subspecialist opinion from London, UK, bringing international expertise to selected cases.',
    icon: 'bi-globe-americas',
  },
];

export const subspecialtyNote =
  'Availability for a specific case is confirmed directly with partner institutions. Contact us to learn more.';