import { contact } from '@/data/contact';
import {
  createReference,
  getSubmissionMeta,
  submitToWeb3Forms,
} from '@/services/web3forms';

export interface EnquiryPayload {
  name: string;
  organisation: string;
  designation: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  contactMethod: string;
  message: string;
  formVariant?: 'full' | 'compact';
  botcheck?: string;
}

export type EnquiryResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

export async function submitEnquiry(
  payload: EnquiryPayload,
): Promise<EnquiryResult> {
  const reference = createReference('PTR');
  const name = payload.name.trim();
  const organisation = payload.organisation.trim();
  const designation = payload.designation.trim();
  const phone = payload.phone.trim();
  const email = payload.email.trim();
  const city = payload.city.trim();
  const service = payload.service.trim();
  const contactMethod = payload.contactMethod?.trim() || 'Email';
  const message = payload.message.trim();
  const serviceLabel =
    contact.enquiryServices.find((item) => item.value === service)?.label ??
    service;
  const meta = getSubmissionMeta();

  const subject =
    `New enquiry: ${serviceLabel} — ${name} (${organisation})`.replace(
      /[\r\n]+/g,
      ' ',
    );

  try {
    const result = await submitToWeb3Forms({
      subject,
      replyTo: email,
      botcheck: payload.botcheck ?? '',
      fields: {
        Form:
          payload.formVariant === 'compact'
            ? 'Contact enquiry (modal)'
            : 'Contact enquiry (page form)',
        Reference: reference,
        Name: name,
        Organisation: organisation,
        Designation: designation || 'Not provided',
        Phone: phone,
        Email: email,
        City: city || 'Not provided',
        Service: serviceLabel,
        'Preferred Contact Method': contactMethod,
        Message: message || 'Not provided',
        'Submitted At': meta.submittedAt,
        'Page URL': meta.pageUrl,
      },
    });

    return result.ok
      ? { ok: true, id: reference }
      : { ok: false, error: result.error };
  } catch {
    return {
      ok: false,
      error:
        'We could not submit your request. Please check your details and try again, or email or call us directly.',
    };
  }
}