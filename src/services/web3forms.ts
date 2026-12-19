const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 15_000;

const RESERVED_FIELDS = new Set([
  'access_key',
  'subject',
  'from_name',
  'replyto',
  'redirect',
  'botcheck',
  'ccemail',
  'webhook',
]);

export type Web3FormsResult =
  | { ok: true }
  | { ok: false; error: string };

export interface Web3FormsSubmission {
  subject: string;
  replyTo: string;
  fromName?: string;
  botcheck?: string;
  fields: Record<string, string>;
}

export function createReference(prefix = 'PTR'): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  let random = '';

  try {
    const values = new Uint32Array(1);
    crypto.getRandomValues(values);
    random = values[0].toString(36).slice(0, 4).toUpperCase().padEnd(4, '0');
  } catch {
    random = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  }

  return `${prefix}-${timestamp}-${random}`;
}

export function getSubmissionMeta(): {
  pageUrl: string;
  submittedAt: string;
} {
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : '';
  const submittedAt =
    new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'Asia/Kolkata',
    }) + ' IST';

  return { pageUrl, submittedAt };
}

export async function submitToWeb3Forms(
  submission: Web3FormsSubmission,
): Promise<Web3FormsResult> {
  const accessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return {
      ok: false,
      error:
        'Online submissions are temporarily unavailable. Please email or call us directly.',
    };
  }

  const fields = Object.fromEntries(
    Object.entries(submission.fields).filter(
      ([key]) => !RESERVED_FIELDS.has(key),
    ),
  );

  const body = {
    access_key: accessKey,
    subject: submission.subject.replace(/[\r\n]+/g, ' '),
    from_name: submission.fromName ?? 'PT Services Website',
    replyto: submission.replyTo,
    botcheck: submission.botcheck ?? '',
    ...fields,
  };

  const controller = new AbortController();
  const timeout = globalThis.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const parsed = await response
      .json()
      .catch(() => null as { success?: boolean; message?: string } | null);

    if (response.ok && parsed?.success === true) {
      return { ok: true };
    }

    console.error(
      '[Web3Forms]',
      response.status,
      parsed?.message ?? response.statusText,
    );

    if (response.status === 429 || response.status >= 500) {
      return {
        ok: false,
        error:
          'We could not send your request right now. Please try again in a few minutes, or email or call us directly.',
      };
    }

    return {
      ok: false,
      error:
        'We could not submit your request. Please check your details and try again, or email or call us directly.',
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        ok: false,
        error:
          'The request timed out. Please try again, or email or call us directly.',
      };
    }

    if (error instanceof TypeError) {
      return {
        ok: false,
        error:
          'We could not connect to the submission service. Please check your connection and try again, or email or call us directly.',
      };
    }

    return {
      ok: false,
      error:
        'We could not submit your request. Please check your details and try again, or email or call us directly.',
    };
  } finally {
    globalThis.clearTimeout(timeout);
  }
}
