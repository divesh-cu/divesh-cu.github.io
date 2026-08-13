export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Imaging Performed',
    description:
      'Patient imaging is performed at the hospital or diagnostic centre.',
    icon: 'bi-camera2',
  },
  {
    number: '02',
    title: 'Case Submitted',
    description:
      'The imaging case and relevant clinical information are made available for reporting.',
    icon: 'bi-upload',
  },
  {
    number: '03',
    title: 'Expert Review',
    description: 'The case is reviewed by an appropriate radiologist.',
    icon: 'bi-search',
  },
  {
    number: '04',
    title: 'Report Delivered',
    description:
      'The completed report is returned to the healthcare institution for clinical use.',
    icon: 'bi-send-check-fill',
  },
];

export const processNote =
  'This is a general overview. The exact technical workflow and platform details are confirmed directly with partner institutions.';