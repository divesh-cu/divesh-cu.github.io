export interface NetworkMetric {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  icon: string;
}

export const networkMetrics: NetworkMetric[] = [
  {
    value: 50,
    suffix: '+',
    label: 'Healthcare Facilities',
    detail: 'Network reach',
    icon: 'bi-buildings-fill',
  },
  {
    value: 2000,
    suffix: '+',
    label: 'Scans Daily',
    detail: 'Imaging volume',
    icon: 'bi-file-earmark-medical-fill',
  },
  {
    value: 30,
    suffix: ' minutes',
    label: 'Turnaround Time (TAT)',
    detail: 'Reported turnaround',
    icon: 'bi-stopwatch-fill',
  },
  {
    value: 50,
    suffix: '+',
    label: 'Expert Radiologists',
    detail: 'Clinical expertise',
    icon: 'bi-person-badge-fill',
  },
];

export interface AIBenefit {
  title: string;
  description: string;
  icon: string;
}

export const aiBenefits: AIBenefit[] = [
  {
    title: 'Faster Diagnosis',
    description:
      'AI can help radiologists surface potential abnormalities and prioritize studies for timely review.',
    icon: 'bi-lightning-charge-fill',
  },
  {
    title: 'Image Pattern Support',
    description:
      'AI-assisted analysis can help identify subtle patterns in medical images for expert consideration.',
    icon: 'bi-bullseye',
  },
  {
    title: 'Workflow Automation',
    description:
      'Automating repetitive workflow steps can give care teams more time to focus on complex cases.',
    icon: 'bi-arrow-repeat',
  },
  {
    title: 'Earlier Detection Support',
    description:
      'Image analysis tools may help surface potential concerns for radiologist review and appropriate follow-up.',
    icon: 'bi-shield-plus',
  },
  {
    title: 'Radiologist Assistance',
    description:
      'AI can provide additional insights while qualified radiologists retain responsibility for clinical decisions.',
    icon: 'bi-person-check-fill',
  },
  {
    title: 'Scalable Healthcare',
    description:
      'Well-designed AI tools can help facilities manage growing imaging workloads alongside clinical teams.',
    icon: 'bi-diagram-3-fill',
  },
];
