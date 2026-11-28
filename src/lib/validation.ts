export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
  sanitized?: ContactPayload;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeInput(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/[<>]/g, "");
}

export function validateContactPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return { valid: false, errors: { message: "Invalid request payload." } };
  }

  const data = raw as Record<string, unknown>;
  const name = sanitizeInput(data.name);
  const email = sanitizeInput(data.email);
  const subject = sanitizeInput(data.subject);
  const message = sanitizeInput(data.message);
  const website = sanitizeInput(data.website);

  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (!name || name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 150) {
    errors.email = "Email address is too long.";
  }

  if (!subject || subject.length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  } else if (subject.length > 150) {
    errors.subject = "Subject must be 150 characters or fewer.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  } else if (message.length > 5000) {
    errors.message = "Message must be 5,000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message, website },
  };
}
