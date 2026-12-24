// Central brand + business configuration. Everything marked PLACEHOLDER must be replaced before launch.
export const SITE = {
  name: 'Safarnama', // PLACEHOLDER brand name (Urdu/Persian: "a travelogue")
  tagline: 'India journeys, privately made',
  url: 'https://www.example-india-journeys.com', // PLACEHOLDER domain
  /** Keep true until launch: adds noindex to every page. robots.txt also blocks crawlers. */
  noindex: true,
  email: 'journeys@example.com', // PLACEHOLDER
  phone: '+91 00000 00000', // PLACEHOLDER
  whatsapp: '910000000000', // PLACEHOLDER — digits only, used for wa.me links
  address: 'Office address to be confirmed, New Delhi, India', // PLACEHOLDER
  hours: 'Mon–Sat, 09:00–19:00 IST',
  social: {
    instagram: '#', facebook: '#', youtube: '#', pinterest: '#', linkedin: '#',
  },
};

export const NAV = [
  { label: 'Destinations', href: '/destinations/', mega: 'destinations' },
  { label: 'India tours', href: '/tours/', mega: 'tours' },
  { label: 'Experiences', href: '/experiences/' },
  { label: 'Luxury holidays', href: '/tours/type/luxury/' },
  { label: 'Travel guide', href: '/journal/', mega: 'guide' },
  { label: 'About us', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;
