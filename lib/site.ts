export const PHONE_DISPLAY = "+92 340 2727725";
export const PHONE_TEL = "tel:+923402727725";
export const WHATSAPP_URL = "https://wa.me/923402727725";

export function whatsappWithText(text: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
