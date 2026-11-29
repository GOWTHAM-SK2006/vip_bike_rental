/**
 * Local Fleet Catalog using the exact photos inside public/assets/bikes.
 *
 * IMPORTANT: Prices and live availability are intentionally kept as editable
 * placeholders so no unverified tariffs or stock claims are shown.
 * Update `rates` and `availability` for each vehicle when finalized.
 */
export const RENTAL_PLANS = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
];

export const BIKES = [
  {
    id: 'yamaha-fzs-green',
    name: 'Yamaha FZ-S',
    category: 'Motorcycles',
    badge: 'Streetfighter',
    transmission: 'Manual Gear',
    fuelNote: 'Fuel-Efficient Street Bike',
    images: [
      '/assets/bikes/yamaha-fzs-green-hills.jpg',
      '/assets/bikes/yamaha-fzs-road.avif',
    ],
    alt: 'Green and black Yamaha FZ-S motorcycle available for rent at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'yamaha-r15-v4',
    name: 'Yamaha R15 V4',
    category: 'Motorcycles',
    badge: 'Sports',
    transmission: 'Manual Gear',
    fuelNote: 'Sporty Fairing & LED Headlamp',
    images: ['/assets/bikes/yamaha-r15-v4-front.jpg'],
    alt: 'Blue Yamaha R15 V4 sports motorcycle with golden front forks at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'yamaha-r15-blue',
    name: 'Yamaha R15 (Blue)',
    category: 'Motorcycles',
    badge: 'Sports',
    transmission: 'Manual Gear',
    fuelNote: 'Aerodynamic Riding Posture',
    images: ['/assets/bikes/yamaha-r15-blue-side.jpg'],
    alt: 'Racing Blue Yamaha R15 sports motorcycle side view at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'street-cruiser-red',
    name: 'Classic Street Cruiser',
    category: 'Motorcycles',
    badge: 'Cruiser',
    transmission: 'Manual Gear',
    fuelNote: 'Relaxed Upright Ergonomics',
    images: ['/assets/bikes/street-cruiser-red.avif'],
    alt: 'Red Classic Street Cruiser motorcycle front view at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'hero-passion-pro',
    name: 'Hero Passion Pro',
    category: 'Motorcycles',
    badge: 'Commuter',
    transmission: 'Manual Gear',
    fuelNote: 'Easy City Commute & Mileage',
    images: [
      '/assets/bikes/hero-passion-pro-right.webp',
      '/assets/bikes/hero-passion-pro-left.avif',
    ],
    alt: 'Blue and black Hero Passion Pro commuter motorcycle at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'honda-dio-grey',
    name: 'Honda Dio',
    category: 'Scooters',
    badge: 'Scooter',
    transmission: 'Automatic (Gearless)',
    fuelNote: 'Light & Nimble City Scooter',
    images: ['/assets/bikes/honda-dio-grey.jpg'],
    alt: 'Matte grey Honda Dio gearless scooter at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'hero-maestro-black',
    name: 'Hero Maestro Edge',
    category: 'Scooters',
    badge: 'Scooter',
    transmission: 'Automatic (Gearless)',
    fuelNote: 'Comfortable Everyday Ride',
    images: ['/assets/bikes/hero-maestro-black.avif'],
    alt: 'Dark grey Hero Maestro Edge scooter at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
  {
    id: 'yamaha-fascino-yellow',
    name: 'Yamaha Fascino',
    category: 'Scooters',
    badge: 'Retro Scooter',
    transmission: 'Automatic (Gearless)',
    fuelNote: 'Stylish Lightweight Scooter',
    images: ['/assets/bikes/yamaha-fascino-yellow.avif'],
    alt: 'Bright yellow Yamaha Fascino scooter at VIP Bike Rentals Coimbatore',
    availability: 'Confirm via WhatsApp',
    rates: {
      daily: 'Daily Tariff — Editable Placeholder',
      weekly: 'Weekly Tariff — Editable Placeholder',
      monthly: 'Monthly Tariff — Editable Placeholder',
    },
  },
];

export const FEATURED_IMAGES = {
  heroMain: {
    src: '/assets/bikes/yamaha-fzs-green-hills.jpg',
    alt: 'Yamaha FZ-S rental motorcycle parked along a scenic green road near Coimbatore',
  },
  fleetLineup: {
    src: '/assets/bikes/fleet-lineup.jpg',
    alt: 'Lineup of motorcycles and scooters at VIP Bike Rentals Coimbatore',
  },
  autoGarage: {
    src: '/assets/garage/vip-auto-garage.webp',
    alt: 'VIP Auto Garage multi-brand two-wheeler service centre in Coimbatore',
  },
};
