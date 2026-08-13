export interface Service {
  number: string;
  title: string;
  description: string;
  icon: string;
  tags?: string[];
  enquiryValue: string;
}

export const services: Service[] = [
  {
    number: '01',
    title: 'General Reporting',
    description:
      'Our General Reporting service provides reliable and routine interpretations for X-ray, CT, MRI, and Mammography scans. With an experienced radiology panel, reports are delivered with a focus on accuracy, consistency, and clarity.',
    icon: 'bi-file-earmark-medical-fill',
    tags: ['X-Ray', 'CT', 'MRI', 'Mammography'],
    enquiryValue: 'general-reporting',
  },
  {
    number: '02',
    title: 'CT Second Opinion',
    description:
      'Our CT Second Opinion service is designed for cases where an additional expert perspective is valuable for confirmation or treatment planning.',
    icon: 'bi-eye-fill',
    enquiryValue: 'ct-second-opinion',
  },
  {
    number: '03',
    title: 'Out-of-Hours Reporting',
    description:
      'Our Out-of-Hours Reporting service provides radiology support during evenings, weekends, holidays, and other periods when in-house availability may be limited.',
    icon: 'bi-clock-history',
    enquiryValue: 'out-of-hours-reporting',
  },
  {
    number: '04',
    title: 'Night Reporting',
    description:
      'Our Night Reporting service provides dedicated night-time reporting support for emergency cases, trauma imaging, and urgent diagnostic scans.',
    icon: 'bi-moon-fill',
    enquiryValue: 'night-reporting',
  },
  {
    number: '05',
    title: 'Sub-Specialty Reporting',
    description:
      'Sub-specialty reporting services in Neurology and Oncology, handled by radiologists with expertise in these fields.',
    icon: 'bi-diagram-3-fill',
    tags: ['Neurology', 'Oncology'],
    enquiryValue: 'sub-specialty-reporting',
  },
  {
    number: '06',
    title: 'Sub-Specialist Opinion from London, UK',
    description:
      'Access to additional subspecialist opinion from London, UK, bringing international expertise to selected cases.',
    icon: 'bi-globe-americas',
    enquiryValue: 'sub-specialist-opinion',
  },
];