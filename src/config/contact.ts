/**
 * Central contact configuration for MediPresence.
 * All components should import from this file so the contact details
 * can be changed in one place.
 *
 * The WhatsApp number +916295388038 is the official MediPresence
 * enquiry number. This is the primary and only verified contact channel.
 *
 * Traditional contact methods (phone, email, address) below are
 * unverified configuration placeholders and should not be presented
 * as official contact information.
 */
export const CONTACT = {
  // Official MediPresence WhatsApp enquiry number
  whatsappNumber: "+916295388038",

  // Traditional contact methods — unverified placeholders
  // phone: "+91 80 000 0000",
  // email: "hello@medipresence.example",
  // addressLine1: "MediPresence Technologies",
  // addressLine2: "Demo Office, Bangalore, Karnataka, India",

  // WhatsApp URL format
  waBaseUrl: "https://wa.me",

  // Source attribution
  sourceLabel: "MediPresence Website",
} as const;

/**
 * Generates a WhatsApp click-to-chat URL with a prefilled message.
 * The message follows the specified format from the requirements.
 *
 * @param enquiryData - All the enquiry form data
 * @returns A properly URL-encoded WhatsApp message URL
 */
export function generateWhatsAppUrl(enquiryData: {
  contactName: string;
  businessName: string;
  phone: string;
  email: string;
  state: string;
  businessType: string;
  existingWebsite?: string;
  requirements: string;
  additionalMessage?: string;
  sourceDemo?: string;
}): string {
  const {
    contactName,
    businessName,
    phone,
    email,
    state,
    businessType,
    existingWebsite,
    requirements,
    additionalMessage,
    sourceDemo,
  } = enquiryData;

  // Build message lines
  const lines: string[] = [];

  // Heading
  lines.push("New Website Development Enquiry");

  // Contact name
  lines.push(`Contact Name: ${contactName}`);

  // Business name
  lines.push(`Business Name: ${businessName}`);

  // Phone
  lines.push(`Phone: ${phone}`);

  // Email (only if provided)
  if (email.trim()) {
    lines.push(`Email: ${email}`);
  }

  // State
  lines.push(`State: ${state}`);

  // Business type
  lines.push(`Business Type: ${businessType}`);

  // Existing website (only if provided)
  if (existingWebsite && existingWebsite.trim()) {
    lines.push(`Existing Website: ${existingWebsite}`);
  }

  // Requirements
  lines.push(`Requirements: ${requirements}`);

  // Additional message (only if provided)
  if (additionalMessage && additionalMessage.trim()) {
    lines.push(`Additional Message: ${additionalMessage}`);
  }

  // Source
  lines.push(`Source: ${sourceDemo || CONTACT.sourceLabel}`);

  // Join lines with real newlines, then encode the query string exactly once.
  const message = lines.join("\n");

  // Build the WhatsApp URL
  const whatsappNumber = CONTACT.whatsappNumber.replace(/^\+/, "");
  const query = new URLSearchParams({ text: message }).toString().replace(/\+/g, "%20");
  return `${CONTACT.waBaseUrl}/${whatsappNumber}?${query}`;
}
