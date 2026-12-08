import type { RegistrationPayload, RegistrationResult } from '@/types';

const REGISTRATION_ENDPOINT = import.meta.env.VITE_REGISTRATION_ENDPOINT?.trim() || '';
const REGISTRATION_FORM_URL = import.meta.env.VITE_REGISTRATION_FORM_URL?.trim() || '';

export function getRegistrationMode(): 'api' | 'external' | 'unconfigured' {
  if (REGISTRATION_ENDPOINT) return 'api';
  if (REGISTRATION_FORM_URL) return 'external';
  return 'unconfigured';
}

export function getExternalFormUrl(): string | undefined {
  return REGISTRATION_FORM_URL || undefined;
}

export async function submitRegistration(
  payload: RegistrationPayload
): Promise<RegistrationResult> {
  // Honeypot check: silently reject bot submissions without calling external endpoints
  if (payload.website && payload.website.trim().length > 0) {
    return {
      ok: false,
      mode: getRegistrationMode(),
      message: 'Submission could not be processed. Please try again.',
    };
  }

  if (REGISTRATION_ENDPOINT) {
    try {
      const response = await fetch(REGISTRATION_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: payload.fullName.trim(),
          email: payload.email.trim(),
          mobile: payload.mobile.trim(),
          college: payload.college.trim(),
          department: payload.department.trim(),
          academicYear: payload.academicYear,
          membershipCategory: payload.membershipCategory || undefined,
          additionalInfo: payload.additionalInfo?.trim() || undefined,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          mode: 'api',
          message: `Registration server returned an error (HTTP ${response.status}). Please try again later or contact the chapter team.`,
        };
      }

      return {
        ok: true,
        mode: 'api',
        message:
          'Your membership application has been submitted. Please check your email for official onboarding instructions.',
      };
    } catch {
      return {
        ok: false,
        mode: 'api',
        message:
          'Unable to reach the registration server. Please check your internet connection and try again.',
      };
    }
  }

  if (REGISTRATION_FORM_URL) {
    return {
      ok: true,
      mode: 'external',
      redirectUrl: REGISTRATION_FORM_URL,
      message: 'Registration is handled via the official external form.',
    };
  }

  return {
    ok: false,
    mode: 'unconfigured',
    message:
      'Registration is not yet open. No official registration endpoint or form URL has been configured yet.',
  };
}
