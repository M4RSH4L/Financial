export interface ContactFormInput {
  name: string;
  email: string;
  company?: string;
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

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = "Please share a short note about your goals (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
