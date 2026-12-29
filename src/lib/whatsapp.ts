import { business } from "@/data/business";

export interface WhatsAppEnquiryOptions {
  message?: string;
  roomName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export function buildWhatsAppMessage(
  options: WhatsAppEnquiryOptions = {}
): string {
  if (options.message) {
    return options.message;
  }

  const lines: string[] = [
    `Namaste, I would like to enquire about accommodation at ${business.name}, ${business.shortLocation}.`,
  ];

  if (options.roomName) {
    lines.push(`Room preference: ${options.roomName}`);
  }
  if (options.checkIn) {
    lines.push(`Check-in date: ${options.checkIn}`);
  }
  if (options.checkOut) {
    lines.push(`Check-out date: ${options.checkOut}`);
  }
  if (options.guests) {
    lines.push(`Number of guests: ${options.guests}`);
  }

  lines.push("Please share current availability and booking details.");
  return lines.join("\n");
}

/**
 * Generates an official WhatsApp click-to-chat URL.
 * Uses only the verified number from centralized business config;
 * when not yet configured, omits the phone segment instead of hardcoding a fake number.
 */
export function buildWhatsAppUrl(
  options: WhatsAppEnquiryOptions = {}
): string {
  const digits = business.whatsappNumber.replace(/\D/g, "");
  const encodedText = encodeURIComponent(buildWhatsAppMessage(options));
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}
