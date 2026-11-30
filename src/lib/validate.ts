export interface EnquiryValues {
  name: string;
  email: string;
  phone: string;
  interest: string;
  property: string;
  message: string;
}
export type RequiredField = "name" | "email" | "interest";
export type EnquiryErrors = Partial<Record<RequiredField, string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: RequiredField, value: string): string | undefined {
  switch (field) {
    case "name":
      return value.trim().length >= 2 ? undefined : "Please enter your full name.";
    case "email":
      return EMAIL_RE.test(value.trim()) ? undefined : "Please enter a valid email address, e.g. name@example.com.";
    case "interest":
      return value ? undefined : "Please choose what you’re interested in.";
  }
}

export function validateEnquiry(v: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const f of ["name", "email", "interest"] as const) {
    const e = validateField(f, v[f]);
    if (e) errors[f] = e;
  }
  return errors;
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}
