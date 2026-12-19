import { useState, type FormEvent } from 'react';
import { Alert, Form, FormFeedback, FormGroup, Input, Label } from 'reactstrap';
import { cn } from '@/utils/cn';
import { contact } from '@/data/contact';
import { submitEnquiry, type EnquiryPayload } from '@/services/enquiry';
import { Icon } from '@/components/Icon';
import {
  isValidEmail,
  isValidPhone,
  isWithinMaxLength,
  LIMITS,
} from '@/utils/validation';

export interface ContactFormProps {
  variant?: 'full' | 'compact';
  className?: string;
  onSuccess?: (reference: string) => void;
  initialService?: string;
}

type Values = Omit<EnquiryPayload, 'service'> & { service: string };
type Errors = Partial<Record<keyof Values, string>>;

const emptyValues: Values = {
  name: '',
  organisation: '',
  designation: '',
  phone: '',
  email: '',
  city: '',
  service: '',
  contactMethod: 'Email',
  message: '',
  botcheck: '',
};

function validate(values: Values, variant: 'full' | 'compact'): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < LIMITS.name.min) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > LIMITS.name.max) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  const organisation = values.organisation.trim();
  if (!organisation) {
    errors.organisation = 'Please enter your hospital or diagnostic centre.';
  } else if (organisation.length < LIMITS.organisation.min) {
    errors.organisation = 'Organisation must be at least 2 characters.';
  } else if (organisation.length > LIMITS.organisation.max) {
    errors.organisation = 'Organisation must be 120 characters or fewer.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid phone number (10–15 digits).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (
    !values.service ||
    !contact.enquiryServices.some((service) => service.value === values.service)
  ) {
    errors.service = 'Please select a service.';
  }

  if (
    variant === 'full' &&
    values.designation.trim() &&
    !isWithinMaxLength(values.designation, LIMITS.designation.max)
  ) {
    errors.designation = 'Designation must be 100 characters or fewer.';
  }
  if (
    variant === 'full' &&
    values.city.trim() &&
    !isWithinMaxLength(values.city, LIMITS.city.max)
  ) {
    errors.city = 'City must be 80 characters or fewer.';
  }
  if (
    values.message.trim() &&
    !isWithinMaxLength(values.message, LIMITS.message.max)
  ) {
    errors.message = 'Message must be 1000 characters or fewer.';
  }
  return errors;
}

export function ContactForm({
  variant = 'full',
  className,
  onSuccess,
  initialService,
}: ContactFormProps) {
  const compact = variant === 'compact';
  const idPrefix = variant === 'compact' ? 'ptr-cta' : 'ptr-contact';
  const [values, setValues] = useState<Values>(() => ({
    ...emptyValues,
    service: initialService ?? '',
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const setField = (field: keyof Values) => (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    setServerError(null);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(values, variant);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    setServerError(null);
    try {
      const result = await submitEnquiry({
        ...values,
        name: values.name.trim(),
        organisation: values.organisation.trim(),
        designation: values.designation.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        city: values.city.trim(),
        service: values.service.trim(),
        contactMethod: values.contactMethod.trim(),
        message: values.message.trim(),
        formVariant: variant,
        botcheck: values.botcheck,
      });
      if (result.ok) {
        if (onSuccess) {
          onSuccess(result.id);
        } else {
          setSubmitted(true);
          setReferenceId(result.id);
        }
      } else {
        setServerError(result.error);
      }
    } catch {
      setServerError('Something went wrong. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center rounded-2xl border border-brand-100 bg-brand-50 px-6 py-12 text-center',
          className,
        )}
        role="status"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white">
          <Icon name="bi-check-lg" className="text-2xl" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">
          Thank you — we&apos;ve received your enquiry
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-brand-muted">
          A member of our team will get back to you shortly.{' '}
          {referenceId && (
            <>
              Your reference is <strong className="text-brand-green">{referenceId}</strong>.
            </>
          )}
        </p>
      </div>
    );
  }

  const fieldClass =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-brand-ink shadow-none transition-colors placeholder:text-brand-muted/70 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-500/10';

  const invalidClass = 'border-red-300 focus:border-red-400 focus:ring-red-500/10';

  return (
    <Form
      onSubmit={handleSubmit}
      noValidate
      className={cn('space-y-4', className)}
    >
      {serverError && (
        <Alert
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
              <p className="font-semibold">We couldn&apos;t send your enquiry</p>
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
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        checked={Boolean(values.botcheck)}
        onChange={(event) =>
          setValues((prev) => ({
            ...prev,
            botcheck: event.target.checked ? 'on' : '',
          }))
        }
        style={{ display: 'none' }}
      />

      <FormGroup>
        <Label for={`${idPrefix}-enquiry-name`} className="text-sm font-semibold text-brand-navy">
          Name <span aria-hidden="true" className="text-red-500">*</span>
        </Label>
        <Input
          id={`${idPrefix}-enquiry-name`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
          maxLength={LIMITS.name.max}
          aria-describedby={errors.name ? `${idPrefix}-enquiry-name-error` : undefined}
          value={values.name}
          invalid={Boolean(errors.name)}
          onChange={setField('name')}
          className={cn(fieldClass, errors.name && invalidClass)}
        />
        {errors.name && (
          <FormFeedback id={`${idPrefix}-enquiry-name-error`} className="mt-1 text-xs text-red-600">{errors.name}</FormFeedback>
        )}
      </FormGroup>

      <FormGroup>
        <Label
          for={`${idPrefix}-enquiry-organisation`}
          className="text-sm font-semibold text-brand-navy"
        >
          Hospital / Diagnostic Centre
          <span aria-hidden="true" className="text-red-500"> *</span>
        </Label>
        <Input
          id={`${idPrefix}-enquiry-organisation`}
          name="organisation"
          type="text"
          autoComplete="organization"
          placeholder="Institution name"
          required
          maxLength={LIMITS.organisation.max}
          aria-describedby={errors.organisation ? `${idPrefix}-enquiry-organisation-error` : undefined}
          value={values.organisation}
          invalid={Boolean(errors.organisation)}
          onChange={setField('organisation')}
          className={cn(fieldClass, errors.organisation && invalidClass)}
        />
        {errors.organisation && (
          <FormFeedback id={`${idPrefix}-enquiry-organisation-error`} className="mt-1 text-xs text-red-600">
            {errors.organisation}
          </FormFeedback>
        )}
      </FormGroup>

      {!compact && (
        <FormGroup>
          <Label for={`${idPrefix}-enquiry-designation`} className="text-sm font-semibold text-brand-navy">
            Designation
          </Label>
          <Input
            id={`${idPrefix}-enquiry-designation`}
            name="designation"
            type="text"
            autoComplete="organization-title"
            placeholder="e.g. Radiology Head, Centre Manager"
            value={values.designation}
            maxLength={LIMITS.designation.max}
            invalid={Boolean(errors.designation)}
            aria-describedby={errors.designation ? `${idPrefix}-enquiry-designation-error` : undefined}
            onChange={setField('designation')}
            className={fieldClass}
          />
          {errors.designation && (
            <FormFeedback id={`${idPrefix}-enquiry-designation-error`} className="mt-1 text-xs text-red-600">
              {errors.designation}
            </FormFeedback>
          )}
        </FormGroup>
      )}

      <div className={compact ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-4 sm:grid-cols-2'}>
        <FormGroup>
          <Label for={`${idPrefix}-enquiry-phone`} className="text-sm font-semibold text-brand-navy">
            Phone <span aria-hidden="true" className="text-red-500">*</span>
          </Label>
          <Input
            id={`${idPrefix}-enquiry-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={values.phone}
            required
            maxLength={LIMITS.phone.maxChars}
            aria-describedby={errors.phone ? `${idPrefix}-enquiry-phone-error` : undefined}
            invalid={Boolean(errors.phone)}
            onChange={setField('phone')}
            className={cn(fieldClass, errors.phone && invalidClass)}
          />
          {errors.phone && (
            <FormFeedback id={`${idPrefix}-enquiry-phone-error`} className="mt-1 text-xs text-red-600">{errors.phone}</FormFeedback>
          )}
        </FormGroup>

        <FormGroup>
          <Label for={`${idPrefix}-enquiry-email`} className="text-sm font-semibold text-brand-navy">
            Email <span aria-hidden="true" className="text-red-500">*</span>
          </Label>
          <Input
            id={`${idPrefix}-enquiry-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@institution.com"
            value={values.email}
            required
            maxLength={LIMITS.email.max}
            aria-describedby={errors.email ? `${idPrefix}-enquiry-email-error` : undefined}
            invalid={Boolean(errors.email)}
            onChange={setField('email')}
            className={cn(fieldClass, errors.email && invalidClass)}
          />
          {errors.email && (
            <FormFeedback id={`${idPrefix}-enquiry-email-error`} className="mt-1 text-xs text-red-600">{errors.email}</FormFeedback>
          )}
        </FormGroup>
      </div>

      {!compact && (
        <FormGroup>
          <Label for={`${idPrefix}-enquiry-city`} className="text-sm font-semibold text-brand-navy">
            City
          </Label>
          <Input
            id={`${idPrefix}-enquiry-city`}
            name="city"
            type="text"
            autoComplete="address-level2"
            placeholder="City"
            value={values.city}
            maxLength={LIMITS.city.max}
            invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? `${idPrefix}-enquiry-city-error` : undefined}
            onChange={setField('city')}
            className={fieldClass}
          />
          {errors.city && (
            <FormFeedback id={`${idPrefix}-enquiry-city-error`} className="mt-1 text-xs text-red-600">
              {errors.city}
            </FormFeedback>
          )}
        </FormGroup>
      )}

      <FormGroup>
        <Label for={`${idPrefix}-enquiry-service`} className="text-sm font-semibold text-brand-navy">
          Service Required <span aria-hidden="true" className="text-red-500">*</span>
        </Label>
        <Input
          id={`${idPrefix}-enquiry-service`}
          name="service"
          type="select"
          value={values.service}
          required
          aria-describedby={errors.service ? `${idPrefix}-enquiry-service-error` : undefined}
          invalid={Boolean(errors.service)}
          onChange={setField('service')}
          className={cn(fieldClass, 'appearance-none', errors.service && invalidClass)}
        >
          <option value="" disabled>
            Select a service
          </option>
          {contact.enquiryServices.map((service) => (
            <option key={service.value} value={service.value}>
              {service.label}
            </option>
          ))}
        </Input>
        {errors.service && (
          <FormFeedback id={`${idPrefix}-enquiry-service-error`} className="mt-1 text-xs text-red-600">{errors.service}</FormFeedback>
        )}
      </FormGroup>

      {!compact && (
        <FormGroup>
          <Label for={`${idPrefix}-enquiry-method`} className="text-sm font-semibold text-brand-navy">
            Preferred Contact Method
          </Label>
          <Input
            id={`${idPrefix}-enquiry-method`}
            name="contactMethod"
            type="select"
            value={values.contactMethod}
            onChange={setField('contactMethod')}
            className={cn(fieldClass, 'appearance-none')}
          >
            <option>Email</option>
            <option>Phone Call</option>
            <option>WhatsApp</option>
          </Input>
        </FormGroup>
      )}

      <FormGroup>
        <Label for={`${idPrefix}-enquiry-message`} className="text-sm font-semibold text-brand-navy">
          Message
        </Label>
        <Input
          id={`${idPrefix}-enquiry-message`}
          name="message"
          type="textarea"
          rows={compact ? 2 : 4}
          placeholder="Tell us a little about your reporting requirements."
          value={values.message}
          maxLength={LIMITS.message.max}
          invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-enquiry-message-error` : undefined}
          onChange={setField('message')}
          className={cn(fieldClass, 'resize-none')}
        />
        {errors.message && (
          <FormFeedback id={`${idPrefix}-enquiry-message-error`} className="mt-1 text-xs text-red-600">
            {errors.message}
          </FormFeedback>
        )}
      </FormGroup>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
            />
            Sending…
          </>
        ) : (
          <>
            <Icon name="bi-send-fill" />
            Request a Consultation
          </>
        )}
      </button>
      <p className="text-center text-xs leading-relaxed text-brand-muted">
        We typically respond within one business day. You can also reach us on{' '}
        <a className="font-semibold text-brand-green hover:underline" href={`tel:${contact.phones[0].tel}`}>
          {contact.phones[0].display}
        </a>
        .
      </p>
    </Form>
  );
}