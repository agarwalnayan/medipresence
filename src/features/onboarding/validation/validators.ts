import type { BusinessInformation } from "../model/types";

export type FieldErrors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\-\s\d]{7,20}$/;

export function digitCount(value: string): number {
  return value.replace(/\D/g, "").length;
}

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return "Enter your email address.";
  if (!EMAIL_PATTERN.test(value.trim())) return "Enter a valid email address, for example name@business.in.";
  return undefined;
}

export function validatePhone(value: string, label = "phone number"): string | undefined {
  if (!value.trim()) return `Enter your ${label}.`;
  const digits = digitCount(value);
  if (!PHONE_PATTERN.test(value.trim()) || digits < 7 || digits > 15) {
    return `Enter a valid ${label} with 7–15 digits. You can use spaces, +, - or brackets.`;
  }
  return undefined;
}

export function validateRequired(value: string, label: string): string | undefined {
  if (!value.trim()) return `Enter your ${label.toLowerCase()}.`;
  return undefined;
}

/** Field-level validation for the "Business information" step. */
export function validateBusinessStep(info: BusinessInformation): FieldErrors {
  const errors: FieldErrors = {};

  const nameError = validateRequired(info.businessName, "business name");
  if (nameError) errors["businessInformation.businessName"] = nameError;
  else if (info.businessName.trim().length < 2) {
    errors["businessInformation.businessName"] = "Business name should be at least 2 characters.";
  }

  const addressError = validateRequired(info.address, "full address");
  if (addressError) errors["businessInformation.address"] = addressError;

  const phoneError = validatePhone(info.phone, "phone number");
  if (phoneError) errors["businessInformation.phone"] = phoneError;

  const emailError = validateEmail(info.email);
  if (emailError) errors["businessInformation.email"] = emailError;

  const hoursError = validateRequired(info.openingHours, "opening hours");
  if (hoursError) errors["businessInformation.openingHours"] = hoursError;
  else if (info.openingHours.trim().length < 4) {
    errors["businessInformation.openingHours"] = "Add at least one line describing when you are open.";
  }

  if (info.whatsapp.trim()) {
    const whatsappError = validatePhone(info.whatsapp, "WhatsApp number");
    if (whatsappError) errors["businessInformation.whatsapp"] = whatsappError;
  }

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
