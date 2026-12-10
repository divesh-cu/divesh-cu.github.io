export interface DemoRequestPayload {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  designation: string;
  message: string;
}

export type DemoRequestResult =
  | { ok: true; reference: string }
  | { ok: false; error: string };

export async function submitDemoRequest(
  _payload: DemoRequestPayload,
): Promise<DemoRequestResult> {
  return {
    ok: false,
    error:
      'Demo requests cannot be submitted online yet because this form is not connected to a request service.',
  };
}
