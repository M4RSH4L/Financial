export interface ContactFormInput {
  name: string;
  email: string;
  role?: string;
  company?: string;
  website?: string;
  industry?: string;
  monthlyRevenue?: string;
  primaryChallenge?: string;
  channels?: string[];
  plan?: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmailAddress(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address (e.g. name@company.com).";
  }
  return null;
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  const emailError = validateEmailAddress(input.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (input.role !== undefined && input.role.trim().length < 2) {
    errors.role = "Please indicate your role.";
  }

  if (input.company !== undefined && input.company.trim().length < 2) {
    errors.company = "Please enter your company name.";
  }

  if (input.industry !== undefined && !input.industry.trim()) {
    errors.industry = "Please select your industry.";
  }

  if (input.monthlyRevenue !== undefined && !input.monthlyRevenue.trim()) {
    errors.monthlyRevenue = "Please select an approximate monthly revenue range.";
  }

  if (input.primaryChallenge !== undefined && !input.primaryChallenge.trim()) {
    errors.primaryChallenge = "Please select your primary business challenge.";
  }

  if (input.channels !== undefined && input.channels.length === 0) {
    errors.channels = "Please select at least one current sales channel.";
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message =
      "Please describe your main commercial challenge (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
