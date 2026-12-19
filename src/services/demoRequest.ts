import {
  createReference,
  getSubmissionMeta,
  submitToWeb3Forms,
} from '@/services/web3forms';

export interface DemoRequestPayload {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  designation: string;
  message: string;
  botcheck?: string;
}

export type DemoRequestResult =
  | { ok: true; reference: string }
  | { ok: false; error: string };

export async function submitDemoRequest(
  payload: DemoRequestPayload,
): Promise<DemoRequestResult> {
  const reference = createReference('PTR');
  const name = payload.name.trim();
  const email = payload.email.trim();
  const phone = payload.phone.trim();
  const organisation = payload.organisation.trim();
  const designation = payload.designation.trim();
  const message = payload.message.trim();
  const meta = getSubmissionMeta();

  const subject =
    `Demo request: ${name} — ${organisation}`.replace(/[\r\n]+/g, ' ');

  try {
    const result = await submitToWeb3Forms({
      subject,
      replyTo: email,
      botcheck: payload.botcheck ?? '',
      fields: {
        Form: 'Demo request',
        Reference: reference,
        Name: name,
        Organisation: organisation,
        Designation: designation,
        Phone: phone,
        Email: email,
        City: 'Not provided',
        Service: 'Not applicable',
        'Preferred Contact Method': 'Not applicable',
        Message: message || 'Not provided',
        'Submitted At': meta.submittedAt,
        'Page URL': meta.pageUrl,
      },
    });

    return result.ok
      ? { ok: true, reference }
      : { ok: false, error: result.error };
  } catch {
    return {
      ok: false,
      error:
        'We could not submit your request. Please check your details and try again, or email or call us directly.',
    };
  }
}
