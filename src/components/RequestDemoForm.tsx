import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Alert } from 'reactstrap';
import { Icon } from '@/components/Icon';
import { contact } from '@/data/contact';
import {
  submitDemoRequest,
  type DemoRequestPayload,
} from '@/services/demoRequest';
import {
  isValidEmail,
  isValidPhone,
  isWithinMaxLength,
  LIMITS,
} from '@/utils/validation';

type DemoRequestErrors = Partial<Record<keyof DemoRequestPayload, string>>;

const initialValues: DemoRequestPayload = {
  name: '',
  email: '',
  phone: '',
  organisation: '',
  designation: '',
  message: '',
  botcheck: '',
};

function validate(values: DemoRequestPayload): DemoRequestErrors {
  const errors: DemoRequestErrors = {};
  const name = values.name.trim();
  if (!name) {
    errors.name = 'Enter your full name.';
  } else if (name.length < LIMITS.name.min) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > LIMITS.name.max) {
    errors.name = 'Name must be 80 characters or fewer.';
  }
  if (!values.email.trim()) {
    errors.email = 'Enter your work email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid work email address.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Enter a phone number.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number, including country code if needed.';
  }
  const organisation = values.organisation.trim();
  if (!organisation) {
    errors.organisation = 'Enter your hospital or healthcare organization.';
  } else if (organisation.length < LIMITS.organisation.min) {
    errors.organisation = 'Organisation must be at least 2 characters.';
  } else if (organisation.length > LIMITS.organisation.max) {
    errors.organisation = 'Organisation must be 120 characters or fewer.';
  }
  const designation = values.designation.trim();
  if (!designation) {
    errors.designation = 'Enter your designation.';
  } else if (designation.length < LIMITS.designation.min) {
    errors.designation = 'Designation must be at least 2 characters.';
  } else if (designation.length > LIMITS.designation.max) {
    errors.designation = 'Designation must be 100 characters or fewer.';
  }
  if (
    values.message.trim() &&
    !isWithinMaxLength(values.message, LIMITS.message.max)
  ) {
    errors.message = 'Message must be 1000 characters or fewer.';
  }
  return errors;
}

export function RequestDemoForm({
  onSuccess,
}: {
  onSuccess?: (reference: string) => void;
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<DemoRequestErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const setField =
    (field: keyof DemoRequestPayload) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      setServerError(null);
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setServerError(null);
    setReference(null);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      const result = await submitDemoRequest({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        organisation: values.organisation.trim(),
        designation: values.designation.trim(),
        message: values.message.trim(),
        botcheck: values.botcheck,
      });
      if (result.ok) {
        if (onSuccess) {
          onSuccess(result.reference);
        } else {
          setReference(result.reference);
        }
      } else {
        setServerError(result.error);
      }
    } catch {
      setServerError(
        'We could not submit your request. Please contact our team directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-brand-ink outline-none transition-colors placeholder:text-brand-muted/70 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        checked={Boolean(values.botcheck)}
        onChange={(event) =>
          setValues((current) => ({
            ...current,
            botcheck: event.target.checked ? 'on' : '',
          }))
        }
        style={{ display: 'none' }}
      />
      {serverError && (
        <Alert
          fade={false}
          color="warning"
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 text-sm text-amber-950"
        >
          <div className="flex items-start gap-3">
            <Icon
              name="bi-exclamation-triangle-fill"
              className="mt-0.5 shrink-0 text-amber-600"
            />
            <div>
              <p className="font-semibold">We couldn&apos;t send your request</p>
              <p className="mt-1">{serverError}</p>
              <p className="mt-2">
                You can reach us at{' '}
                <a
                  className="font-semibold underline"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>{' '}
                or call{' '}
                <a
                  className="font-semibold underline"
                  href={`tel:${contact.phones[0].tel}`}
                >
                  {contact.phones[0].display}
                </a>
                .
              </p>
            </div>
          </div>
        </Alert>
      )}

      {reference && (
        <Alert fade={false} color="success" role="status">
          Your demo request has been submitted. Reference: {reference}
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-name" className="text-sm font-semibold text-brand-navy">
            Full name <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="demo-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={setField('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'demo-name-error' : undefined}
            className={inputClass}
            placeholder="Your full name"
            maxLength={LIMITS.name.max}
            required
          />
          {errors.name && (
            <p id="demo-name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-email" className="text-sm font-semibold text-brand-navy">
            Work email <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="demo-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={setField('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'demo-email-error' : undefined}
            className={inputClass}
            placeholder="you@organization.com"
            maxLength={LIMITS.email.max}
            required
          />
          {errors.email && (
            <p id="demo-email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-phone" className="text-sm font-semibold text-brand-navy">
            Phone number <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={setField('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'demo-phone-error' : undefined}
            className={inputClass}
            placeholder="+91 98765 43210"
            maxLength={LIMITS.phone.maxChars}
            required
          />
          {errors.phone && (
            <p id="demo-phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="demo-organisation"
            className="text-sm font-semibold text-brand-navy"
          >
            Hospital / healthcare organization{' '}
            <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="demo-organisation"
            name="organisation"
            autoComplete="organization"
            value={values.organisation}
            onChange={setField('organisation')}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={
              errors.organisation ? 'demo-organisation-error' : undefined
            }
            className={inputClass}
            placeholder="Organization name"
            maxLength={LIMITS.organisation.max}
            required
          />
          {errors.organisation && (
            <p
              id="demo-organisation-error"
              className="mt-1 text-xs text-red-600"
            >
              {errors.organisation}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="demo-designation"
          className="text-sm font-semibold text-brand-navy"
        >
          Designation <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="demo-designation"
          name="designation"
          autoComplete="organization-title"
          value={values.designation}
          onChange={setField('designation')}
          aria-invalid={Boolean(errors.designation)}
          aria-describedby={
            errors.designation ? 'demo-designation-error' : undefined
          }
          className={inputClass}
          placeholder="e.g. Radiology Head, Centre Manager"
          maxLength={LIMITS.designation.max}
          required
        />
        {errors.designation && (
          <p id="demo-designation-error" className="mt-1 text-xs text-red-600">
            {errors.designation}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="demo-message" className="text-sm font-semibold text-brand-navy">
          Message <span className="font-normal text-brand-muted">(optional)</span>
        </label>
        <textarea
          id="demo-message"
          name="message"
          rows={3}
          value={values.message}
          onChange={setField('message')}
          maxLength={LIMITS.message.max}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'demo-message-error' : undefined}
          className={`${inputClass} resize-y`}
          placeholder="What would you like to explore in a demo?"
        />
        {errors.message && (
          <p id="demo-message-error" className="mt-1 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? 'Submitting…' : 'Submit demo request'}
        <Icon name="bi-arrow-right" />
      </button>
      <p className="text-center text-xs leading-relaxed text-brand-muted">
        We typically respond within one business day.
      </p>
    </form>
  );
}
