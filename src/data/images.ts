export interface SiteImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/**
 * Centralised image registry so imagery can be swapped without touching
 * component code. All assets are served from /public/images.
 */
export const images = {
  heroMri: {
    src: '/images/hero-mri.jpg',
    alt: 'Modern MRI scanner in a well-lit hospital diagnostic room',
    width: 1600,
    height: 1067,
  },
  aboutWorkstation: {
    src: '/images/about-workstation.jpg',
    alt: 'Radiology professional attending to a patient beside an MRI scanner',
    width: 1400,
    height: 933,
  },
  aboutScan: {
    src: '/images/about-scan.jpg',
    alt: 'Close-up of an MRI scan displayed on a medical monitor',
    width: 1400,
    height: 933,
  },
  coverageMri: {
    src: '/images/coverage-mri.jpg',
    alt: 'Modern MRI imaging equipment in a hospital setting',
    width: 1600,
    height: 2400,
  },
} satisfies Record<string, SiteImage>;