export interface Region {
  slug: string;
  name: string;
  short: string;
  intro: string;
  best: string;
  hero: string; // image key
  /** map label position in lon/lat */
  label: [number, number];
}

export const regions: Region[] = [
  {
    slug: 'north', name: 'North India', short: 'Mughal cities and the sacred Ganges',
    intro: 'Delhi, Agra and Varanasi trace two thousand years of empire and faith along the plains of the Yamuna and the Ganges — the India most travellers picture first, and rarely forget.',
    best: 'October to March. Summers (April–June) are very hot; the monsoon arrives in July.',
    hero: 'destinations/agra', label: [79.5, 27.2],
  },
  {
    slug: 'rajasthan', name: 'Rajasthan', short: 'Desert forts, lake palaces and blue cities',
    intro: 'The land of kings: sandstone fortresses above walled cities, lakeside palaces turned hotels, and the Thar Desert rolling west to the border.',
    best: 'October to March. The Pushkar Camel Fair falls in October or November.',
    hero: 'destinations/jaisalmer', label: [73.6, 26.6],
  },
  {
    slug: 'himalaya', name: 'Himalayan India', short: 'High passes, monasteries and mountain valleys',
    intro: 'From the orchards of Himachal to the high-altitude desert of Ladakh and the lakes of Kashmir — India’s cool, vertical north.',
    best: 'April to June and September to October for the hills; June to September for Ladakh and Spiti.',
    hero: 'destinations/ladakh', label: [76.8, 33.6],
  },
  {
    slug: 'south', name: 'South India', short: 'Backwaters, spice hills and temple towns',
    intro: 'Slow-moving backwaters, tea-covered hills, Dravidian temple cities and French-colonial streets — tropical, green and deeply traditional.',
    best: 'October to March for most of the south; the hill stations are pleasant into May.',
    hero: 'destinations/kerala', label: [77.6, 12.4],
  },
  {
    slug: 'west', name: 'Western India', short: 'Goa, Mumbai and the white Rann',
    intro: 'Mumbai’s energy, Goa’s Portuguese-era churches and beaches, Gujarat’s stepwells and the salt desert of Kutch, and the rock-cut caves of Ajanta and Ellora.',
    best: 'November to February. The Rann Utsav runs roughly November to February.',
    hero: 'destinations/goa', label: [74.6, 19.6],
  },
  {
    slug: 'central', name: 'Central India', short: 'Tiger forests and temple art',
    intro: 'The heart of tiger country — Bandhavgarh, Kanha and Pench — together with the sculpted temples of Khajuraho.',
    best: 'October to June for parks (core zones close roughly July–September); February to May for best tiger sightings.',
    hero: 'destinations/bandhavgarh', label: [79.5, 23.0],
  },
  {
    slug: 'east', name: 'Eastern India', short: 'Kolkata, Darjeeling and Odisha’s temples',
    intro: 'Kolkata’s literary and colonial heritage, Darjeeling’s tea slopes under Kangchenjunga, and the great temples of the Odisha coast.',
    best: 'October to March for the plains; March to May and October to November for Darjeeling.',
    hero: 'destinations/darjeeling', label: [86.4, 22.4],
  },
  {
    slug: 'northeast', name: 'Northeast India', short: 'Rhinos, living bridges and Himalayan monasteries',
    intro: 'Seven sister states and Sikkim: rainforests, rhino grasslands, matrilineal Khasi villages and remote Buddhist valleys — India’s least-visited frontier.',
    best: 'October to April. Kaziranga is open roughly November to April.',
    hero: 'destinations/kaziranga', label: [93.4, 26.4],
  },
  {
    slug: 'islands', name: 'Indian Islands', short: 'Andaman and Lakshadweep',
    intro: 'Coral reefs, white sand and dense tropical forest on two archipelagos far from the mainland.',
    best: 'November to April, outside the monsoon.',
    hero: 'destinations/andaman', label: [92.7, 11.7],
  },
];

export const regionBySlug = Object.fromEntries(regions.map((r) => [r.slug, r]));
