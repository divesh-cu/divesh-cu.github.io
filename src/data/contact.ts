export interface Phone {
  display: string;
  tel: string;
}

export interface EnquiryRecipient {
  label: string;
  value: string;
}

export const contact = {
  businessName: 'Purvanchal Teleradiology Services Pvt. Ltd.',
  associatedCentre: 'Purvanchal Diagnostic Centre',
  contactPerson: 'Diwesh Kumar Rai',
  phones: [
    { display: '9369061397', tel: '+919369061397' },
    { display: '7753811147', tel: '+917753811147' },
  ] satisfies Phone[],
  email: 'diwesh.purvanchaldiagnostic@gmail.com',
  address: {
    line1: 'Fatima Hospital By-Pass Rd',
    line2: 'Rail Vihar Ph-2 Colony',
    line3: 'Raptinagar Phase-4',
    city: 'Gorakhpur, Uttar Pradesh 273013',
  },
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Fatima+Hospital+By-Pass+Rd+Rail+Vihar+Ph-2+Colony+Raptinagar+Phase-4+Gorakhpur+Uttar+Pradesh+273013',
  hours: '24 × 7 × 365',
  enquiryServices: [
    { label: 'General Reporting', value: 'general-reporting' },
    { label: 'CT Second Opinion', value: 'ct-second-opinion' },
    { label: 'Out-of-Hours Reporting', value: 'out-of-hours-reporting' },
    { label: 'Night Reporting', value: 'night-reporting' },
    { label: 'Sub-Specialty Reporting', value: 'sub-specialty-reporting' },
    { label: 'Sub-Specialist Opinion', value: 'sub-specialist-opinion' },
    { label: 'Other', value: 'other' },
  ] satisfies EnquiryRecipient[],
} as const;

export const addressBlock = `
  ${contact.address.line1}, ${contact.address.line2}, ${contact.address.line3}.\n${contact.address.city}
`.trim();