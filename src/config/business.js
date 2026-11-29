/**
 * Central Business Configuration for VIP Bike Rentals, Coimbatore.
 * Edit phone numbers, WhatsApp numbers, address, and map links here.
 */
export const BUSINESS_CONFIG = {
  brandName: 'VIP Bike Rentals',
  garageName: 'VIP Auto Garage',
  tagline: 'Your Ride. Your Freedom.',
  subtitle: 'Explore Coimbatore on Two Wheels.',
  city: 'Coimbatore',
  areaPlaceholder: 'New Siddhapudur, Coimbatore (Full Address Placeholder — Edit in src/config/business.js)',
  hoursPlaceholder: 'Working Hours: Contact to Confirm (Editable Placeholder)',

  // Configurable WhatsApp & Contact Numbers (10-digit Indian numbers + country code)
  whatsappNumbers: [
    {
      id: 'primary',
      label: 'Primary Desk & Garage',
      display: '79043 27469',
      e164: '917904327469',
      telHref: 'tel:+917904327469',
    },
    {
      id: 'secondary',
      label: 'Booking Support',
      display: '99526 89436',
      e164: '919952689436',
      telHref: 'tel:+919952689436',
    },
  ],

  // Common Coimbatore pickup points shown as quick suggestions in the booking form
  pickupSuggestions: [
    'New Siddhapudur (Main Pickup & Garage)',
    'Gandhipuram',
    'Coimbatore Junction',
    'RS Puram',
    'Peelamedu',
  ],

  // Replace with your verified Google Maps link or embed URL when ready
  googleMapsUrl: 'https://maps.google.com/?q=VIP+Bike+Rentals+New+Siddhapudur+Coimbatore',
  googleMapsPlaceholderNote:
    'Google Maps Location Placeholder — Update BUSINESS_CONFIG.googleMapsUrl with your exact pin link.',
};
