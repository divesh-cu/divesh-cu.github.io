export interface ImagingModality {
  id: string;
  name: string;
  description: string;
  icon: string;
  items: string[];
  note?: string;
}

export const imagingModalities: ImagingModality[] = [
  {
    id: 'mri',
    name: 'MRI',
    description:
      'Magnetic resonance imaging reporting covering a wide range of examinations.',
    icon: 'bi-layers-fill',
    items: ['Brain', 'Other Parts', 'Angiography', 'MSK', 'Screening'],
  },
  {
    id: 'ct',
    name: 'CT',
    description:
      'Computed tomography reporting across common and advanced examinations.',
    icon: 'bi-box-fill',
    items: [
      'CT Brain',
      'CT Angiography',
      'CT Urography',
      'CT Whole Abdomen',
      'CT PNS',
      'CT Temporal Bone',
      'CT Neck',
      'CT KUB',
    ],
  },
  {
    id: 'xray',
    name: 'X-Ray',
    description: 'Plain radiography reporting for routine and special studies.',
    icon: 'bi-badge-tm-fill',
    items: ['X-Ray (AP/LAT View)', 'Special Procedure'],
  },
];

export const imagingFeesNote =
  'Professional fees are available on request. Please get in touch for current service details.';