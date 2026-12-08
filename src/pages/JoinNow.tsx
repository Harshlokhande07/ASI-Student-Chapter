import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  ExternalLink,
  Info,
  Terminal,
  Users,
} from 'lucide-react';
import { membershipConfig } from '@/data/membership';
import { siteConfig } from '@/data/site';
import {
  getExternalFormUrl,
  getRegistrationMode,
  submitRegistration,
} from '@/services/registration';
import { SectionHeading } from '@/components/SectionHeading';
import { FormField } from '@/components/FormField';
import { Button } from '@/components/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const benefitIconMap = {
  award: Award,
  briefcase: Briefcase,
  users: Users,
  terminal: Terminal,
  book: BookOpen,
  compass: Compass,
};

interface FormState {
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  department: string;
  academicYear: string;
  membershipCategory: string;
  additionalInfo: string;
  privacyAccepted: boolean;
  website: string; // honeypot
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialFormState: FormState = {
  fullName: '',
  email: '',
  mobile: '',
  college: '',
  department: '',
  academicYear: '',
  membershipCategory: membershipConfig.categories[0] ?? '',
  additionalInfo: '',
  privacyAccepted: false,
  website: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function JoinNow() {
  useDocumentTitle(
    `Join Now | ${siteConfig.shortName}`,
    'Apply for student membership in the ASI Student Chapter. Review eligibility, benefits, and submit your application.'
  );

  const registrationMode = getRegistrationMode();
  const externalFormUrl = getExternalFormUrl();

  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }

    const cleanedMobile = form.mobile.replace(/\s+/g, '');
    if (!cleanedMobile) {
      next.mobile = 'Mobile number is required.';
    } else if (!INDIAN_MOBILE_REGEX.test(cleanedMobile)) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }

    if (!form.college.trim()) next.college = 'College / institution name is required.';
    if (!form.department.trim()) next.department = 'Department is required.';
    if (!form.academicYear) next.academicYear = 'Select your current academic year.';
    if (!form.privacyAccepted) {
      next.privacyAccepted = 'You must confirm the privacy notice before submitting.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = await submitRegistration({
      fullName: form.fullName,
      email: form.email,
      mobile: form.mobile.replace(/\s+/g, ''),
      college: form.college,
      department: form.department,
      academicYear: form.academicYear,
      membershipCategory: form.membershipCategory || undefined,
      additionalInfo: form.additionalInfo,
      website: form.website,
    });
    setSubmitting(false);

    if (result.ok) {
      if (result.mode === 'external' && result.redirectUrl) {
        window.open(result.redirectUrl, '_blank', 'noopener,noreferrer');
      }
      setSubmitStatus({ type: 'success', message: result.message });
      setForm(initialFormState);
    } else {
      setSubmitStatus({
        type: result.mode === 'unconfigured' ? 'info' : 'error',
        message: result.message,
      });
    }
  };

  const inputClasses =
    'min-h-[44px] w-full rounded-lg border border-border-subtle bg-surface-light px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-primary focus:outline-none';

  return (
    <div>
      {/* Header */}
      <section className="bg-surface-dark py-16 text-ink-inverse sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            MEMBERSHIP APPLICATION
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Join the ASI Student Chapter
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-inverse-muted sm:text-lg">
            {membershipConfig.intro}
          </p>
          <p className="mt-3 text-sm text-ink-inverse-muted">
            <strong className="text-ink-inverse">Eligibility:</strong> {membershipConfig.eligibility}
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="MEMBER BENEFITS"
            title="What Membership Offers"
            description="Benefits marked as placeholders reflect planned chapter tracks and will be updated once finalized."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {membershipConfig.benefits.map((benefit) => {
              const Icon = benefitIconMap[benefit.icon];
              return (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Step Joining Process */}
      <section className="border-y border-border-subtle bg-surface-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="ONBOARDING WORKFLOW"
            title="5-Step Joining Process"
            align="center"
          />

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {membershipConfig.steps.map((s) => (
              <li
                key={s.step}
                className="relative rounded-xl border border-border-subtle bg-surface-light p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary font-mono text-xs font-bold text-white">
                  0{s.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-primary">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Optional Fee Block */}
          {membershipConfig.feeInfo && (
            <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-brand-primary/30 bg-brand-primary/5 p-6 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-primary">
                MEMBERSHIP FEE
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-ink-primary">
                {membershipConfig.feeInfo.amount}{' '}
                <span className="text-sm font-normal text-ink-secondary">
                  / {membershipConfig.feeInfo.period}
                </span>
              </p>
              <p className="mt-2 text-sm text-ink-secondary">{membershipConfig.feeInfo.notes}</p>
            </div>
          )}
        </div>
      </section>

      {/* Registration Form */}
      <section id="registration-form" className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="APPLICATION FORM"
            title="Submit Your Details"
            description="Fields marked with * are required."
          />

          {/* Unconfigured Registration Notice */}
          {registrationMode === 'unconfigured' && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
            >
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden="true" />
              <div>
                <p className="font-semibold">Registration not yet open</p>
                <p className="mt-1 leading-relaxed">
                  No official registration endpoint or form URL is configured yet. You can still
                  test client-side validation below, and submissions will not be faked until an
                  endpoint is connected.
                </p>
              </div>
            </div>
          )}

          {registrationMode === 'external' && externalFormUrl && (
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold">Official External Form Configured</p>
                <p className="mt-0.5 text-xs text-blue-800">
                  Submitting below validates your details and opens the official registration form.
                </p>
              </div>
              <Button
                href={externalFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                Open Form Directly
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-6 rounded-2xl border border-border-subtle bg-surface-card p-6 shadow-sm sm:p-8"
          >
            {/* Honeypot field against bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="fullName" label="Full Name" required error={errors.fullName}>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  placeholder="Enter your full name"
                  className={inputClasses}
                />
              </FormField>

              <FormField id="email" label="Email Address" required error={errors.email}>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="student@institution.edu"
                  className={inputClasses}
                />
              </FormField>

              <FormField
                id="mobile"
                label="Mobile Number"
                required
                error={errors.mobile}
                hint="10-digit Indian mobile number"
              >
                <input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                  placeholder="9876543210"
                  className={inputClasses}
                />
              </FormField>

              <FormField id="college" label="College / Institution" required error={errors.college}>
                <input
                  id="college"
                  type="text"
                  required
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  aria-invalid={Boolean(errors.college)}
                  aria-describedby={errors.college ? 'college-error' : undefined}
                  placeholder="Your college or institute name"
                  className={inputClasses}
                />
              </FormField>

              <FormField id="department" label="Department" required error={errors.department}>
                <input
                  id="department"
                  type="text"
                  required
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  aria-invalid={Boolean(errors.department)}
                  aria-describedby={errors.department ? 'department-error' : undefined}
                  placeholder="e.g. Electronics, Computer, Mechanical"
                  className={inputClasses}
                />
              </FormField>

              <FormField id="academicYear" label="Academic Year" required error={errors.academicYear}>
                <select
                  id="academicYear"
                  required
                  value={form.academicYear}
                  onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                  aria-invalid={Boolean(errors.academicYear)}
                  aria-describedby={errors.academicYear ? 'academicYear-error' : undefined}
                  className={inputClasses}
                >
                  <option value="">Select year</option>
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Final Year">Final Year</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </FormField>
            </div>

            {membershipConfig.categories.length > 0 && (
              <FormField id="membershipCategory" label="Membership Category">
                <select
                  id="membershipCategory"
                  value={form.membershipCategory}
                  onChange={(e) => setForm({ ...form, membershipCategory: e.target.value })}
                  className={inputClasses}
                >
                  {membershipConfig.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </FormField>
            )}

            <FormField
              id="additionalInfo"
              label="Additional Information"
              hint="Optional: areas of technical interest, projects, or questions."
            >
              <textarea
                id="additionalInfo"
                rows={3}
                value={form.additionalInfo}
                onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
                placeholder="Tell us about your engineering interests..."
                className="w-full rounded-lg border border-border-subtle bg-surface-light px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
              />
            </FormField>

            {/* Privacy Notice Checkbox */}
            <div className="space-y-1.5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  id="privacyAccepted"
                  type="checkbox"
                  checked={form.privacyAccepted}
                  onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
                  aria-invalid={Boolean(errors.privacyAccepted)}
                  aria-describedby={errors.privacyAccepted ? 'privacyAccepted-error' : undefined}
                  className="mt-1 h-4 w-4 rounded border-border-subtle text-brand-primary focus:ring-brand-primary"
                />
                <span className="text-xs leading-relaxed text-ink-secondary">
                  {membershipConfig.privacyNotice}{' '}
                  <span className="text-red-600" aria-hidden="true">
                    *
                  </span>
                </span>
              </label>
              {errors.privacyAccepted && (
                <p id="privacyAccepted-error" role="alert" className="text-xs font-medium text-red-600">
                  {errors.privacyAccepted}
                </p>
              )}
            </div>

            {/* Submit Status Banner */}
            {submitStatus && (
              <div
                role="status"
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  submitStatus.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : submitStatus.type === 'info'
                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {submitStatus.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? 'Submitting Application...' : 'Submit Application'}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
