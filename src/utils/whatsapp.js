import { BUSINESS_CONFIG } from '../config/business';

/**
 * Formats a clean, readable WhatsApp booking message and returns the Click-to-Chat URL.
 */
export function buildWhatsAppBookingUrl({
  customerName,
  phoneNumber,
  selectedBike,
  rentalPlan,
  pickupDate,
  returnDate,
  pickupLocation,
  businessNumberE164,
}) {
  const targetNumber =
    businessNumberE164 || BUSINESS_CONFIG.whatsappNumbers[0].e164;

  const lines = [
    `*New Bike Rental Inquiry - ${BUSINESS_CONFIG.brandName}*`,
    '',
    `*Customer Name:* ${customerName.trim()}`,
    `*Phone Number:* ${phoneNumber.trim()}`,
    `*Selected Bike:* ${selectedBike}`,
    `*Rental Duration:* ${rentalPlan}`,
    `*Pickup Date:* ${pickupDate}`,
    `*Return Date:* ${returnDate}`,
    `*Pickup Location:* ${pickupLocation.trim()}`,
    '',
    'Please confirm availability and rental tariff. Thank you!',
  ];

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${targetNumber}?text=${encodedMessage}`;
}

/**
 * Builds a quick general inquiry WhatsApp link.
 */
export function buildQuickWhatsAppUrl(
  businessNumberE164 = BUSINESS_CONFIG.whatsappNumbers[0].e164,
  customText = `Hello ${BUSINESS_CONFIG.brandName}, I would like to know about bike availability and rental rates in Coimbatore.`
) {
  return `https://wa.me/${businessNumberE164}?text=${encodeURIComponent(customText)}`;
}
