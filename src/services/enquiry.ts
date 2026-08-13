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
}

export type EnquiryResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

/**
 * Submission abstraction for B2B enquiries.
 *
 * Currently this simulates a successful submission so the form can be used
 * end-to-end today. To connect a real backend (API route, email service,
 * CRM, etc.), replace the internals of `submitEnquiry` with the actual
 * request and keep the same return type.
 */
export async function submitEnquiry(
  _payload: EnquiryPayload,
): Promise<EnquiryResult> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { ok: true, id: `PTR-${Date.now().toString(36).toUpperCase()}` };
}