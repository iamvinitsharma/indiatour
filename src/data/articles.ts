// Travel Journal. Practical facts (visa rules, fees, dates) must be re-checked before publication.
export interface Article {
  slug: string; title: string; description: string; image: string; category: string; minutes: number;
  date: string; answer: string; body: { h?: string; p?: string[]; list?: string[] }[]; related: string[];
}

export const articles: Article[] = [
  {
    slug: 'best-time-to-visit-india', title: 'The Best Time to Visit India, Region by Region', category: 'Planning', minutes: 7, date: '2026-11-02',
    image: 'hero/hero-kerala', description: 'India has no single “best season”. Here is when to go to Rajasthan, Kerala, the Himalaya, the tiger parks and the islands.',
    answer: 'For most first-time visitors, October to March is the best time to visit India: dry, sunny and comfortable across Rajasthan, the Golden Triangle, Kerala and Goa. Ladakh and Spiti are best from June to September, and the tiger reserves from February to May.',
    body: [
      { h: 'Three seasons, many climates', p: ['India stretches from the Himalaya to the tropics, so the weather in Leh and in Kochi on the same day can be very different. It helps to think in three broad seasons: the cool, dry winter (October to March), the hot pre-monsoon (April to June) and the monsoon (roughly June to September).'] },
      { h: 'October to March: the classic season', p: ['This is the best time for the Golden Triangle, Rajasthan, Varanasi, Kerala, Goa and Tamil Nadu. Days are warm and clear; December and January nights in the north can be cold, and fog sometimes delays early flights and trains around Delhi.'] },
      { h: 'April to June: go high', p: ['The plains heat up quickly, so this is the time for the hill stations of Himachal and Uttarakhand, Kashmir and Darjeeling. It is also the best time for tigers: as waterholes shrink, animals become easier to find.'] },
      { h: 'June to September: monsoon and mountains', p: ['Ladakh and Spiti lie in the rain shadow of the Himalaya and are at their best now. Elsewhere the monsoon brings lush landscapes and fewer visitors; Kerala’s monsoon is the traditional season for Ayurveda. Tiger-reserve core zones close for these months.'] },
      { h: 'Quick guide', list: ['Rajasthan and the Golden Triangle: October–March', 'Kerala and South India: October–March', 'Ladakh and Spiti: June–September', 'Kashmir: April–October', 'Tiger safaris: October–June (best February–May)', 'Andaman Islands: November–April'] },
    ], related: ['first-time-travellers-guide', 'two-week-india-itinerary'],
  },
  {
    slug: 'first-time-travellers-guide', title: 'A First-Time Traveller’s Guide to India', category: 'Planning', minutes: 8, date: '2026-10-18',
    image: 'destinations/new-delhi', description: 'Visas, money, health, etiquette and pacing — what to know before your first trip to India.',
    answer: 'For a first trip to India, get an e-Visa through the official government website, plan for two weeks if you can, start with the Golden Triangle, keep the pace gentle, dress modestly at religious sites, drink bottled or filtered water and use a trusted driver and guides.',
    body: [
      { h: 'Start with a gentle route', p: ['Delhi, Agra and Jaipur (the Golden Triangle) make an ideal first week: short drives, outstanding monuments and good hotels. Add Rajasthan, Varanasi or Kerala for a second week.'] },
      { h: 'Visas and documents', p: ['Most nationalities can apply for an e-Visa at indianvisaonline.gov.in. Your passport needs at least six months’ validity and two blank pages. Use only the official site — many look-alike agencies charge extra fees.'] },
      { h: 'Money', p: ['The currency is the Indian rupee (INR). Cards are widely accepted in hotels and larger shops, and UPI digital payments are everywhere, but carry some cash for tips and small purchases. ATMs are common in cities.'] },
      { h: 'Health', p: ['Speak to a travel clinic six to eight weeks before you go. Drink bottled or filtered water, choose busy food stalls and freshly cooked food, and carry basic medicines. Travel insurance with medical cover is essential.'] },
      { h: 'Etiquette', list: ['Remove shoes before entering temples, mosques, gurdwaras and many homes.', 'Cover shoulders and knees at religious sites; carry a light scarf.', 'Use your right hand for eating and passing things.', 'Ask before photographing people.'] },
    ], related: ['india-visa-guide', 'what-to-pack-for-india', 'travelling-safely-responsibly'],
  },
  {
    slug: 'golden-triangle-travel-guide', title: 'The Ultimate Golden Triangle Travel Guide', category: 'Destinations', minutes: 6, date: '2026-09-30',
    image: 'destinations/jaipur', description: 'How long to spend in Delhi, Agra and Jaipur, the best order, and the experiences most visitors miss.',
    answer: 'The Golden Triangle links Delhi, Agra and Jaipur, each about four to five hours apart by road. Allow at least six nights: two in Delhi, one or two in Agra and two or three in Jaipur. See the Taj Mahal at sunrise and remember it is closed on Fridays.',
    body: [
      { h: 'How long do you need?', p: ['Six or seven nights is comfortable. You can rush it in four, but you will spend much of the time in the car.'] },
      { h: 'Delhi', p: ['Start with Old Delhi — Jama Masjid, the spice market of Khari Baoli and a food walk — then contrast it with Humayun’s Tomb and Lutyens’ New Delhi.'] },
      { h: 'Agra', p: ['Stay overnight so you can visit the Taj Mahal at sunrise. Agra Fort and the “Baby Taj” are often overlooked and well worth seeing. Stop at Fatehpur Sikri on the drive to Jaipur.'] },
      { h: 'Jaipur', p: ['Visit Amber Fort early, then the City Palace and Jantar Mantar. Spend an afternoon in the bazaars, and if you can, visit Bagru to see traditional block-printing.'] },
      { h: 'Good extensions', list: ['Ranthambore for tigers (2 nights)', 'Varanasi for the Ganges (2–3 nights)', 'Udaipur for lakes and palaces (2–3 nights)'] },
    ], related: ['best-time-to-visit-india', 'most-beautiful-places-rajasthan'],
  },
  {
    slug: 'most-beautiful-places-rajasthan', title: 'The Most Beautiful Places to Visit in Rajasthan', category: 'Destinations', minutes: 6, date: '2026-09-12',
    image: 'destinations/jodhpur', description: 'From the blue lanes of Jodhpur to the mural-covered palace of Bundi — Rajasthan’s finest places.',
    answer: 'Rajasthan’s most beautiful places include Udaipur’s lake palaces, Jodhpur’s Mehrangarh Fort above the Blue City, Jaisalmer’s golden fort and dunes, Jaipur’s Amber Fort, the painted palace of Bundi, and the holy lake of Pushkar.',
    body: [
      { h: 'Udaipur', p: ['White marble palaces on Lake Pichola. Take a sunset boat and visit the City Palace in the morning light.'] },
      { h: 'Jodhpur', p: ['Mehrangarh is perhaps India’s most impressive fort; below it, the old city’s houses are washed in indigo blue.'] },
      { h: 'Jaisalmer', p: ['A living fort of golden sandstone in the Thar Desert, with carved havelis and a night in the dunes nearby.'] },
      { h: 'Bundi and Pushkar', p: ['Bundi has some of the finest murals in Rajasthan and very few crowds. Pushkar is a small pilgrim town around a sacred lake, transformed each autumn by its camel fair.'] },
    ], related: ['golden-triangle-travel-guide', 'best-luxury-experiences-india'],
  },
  {
    slug: 'best-luxury-experiences-india', title: 'The Best Luxury Experiences in India', category: 'Inspiration', minutes: 5, date: '2026-08-27',
    image: 'stays/heritage-palaces', description: 'Palace hotels, private houseboats, luxury trains and jungle lodges — India at its most refined.',
    answer: 'India’s best luxury experiences include staying in heritage palace hotels in Udaipur and Jodhpur, travelling by luxury train through Rajasthan, a private houseboat in Kerala, a luxury tented camp in the Thar Desert, and small naturalist-led lodges in the tiger reserves.',
    body: [
      { h: 'Palace hotels', p: ['Rajasthan has some of the world’s most remarkable hotels — former royal palaces, some still home to the families who built them.'] },
      { h: 'Luxury trains', p: ['Several luxury trains tour Rajasthan and central India over a week, with private cabins and off-train excursions.'] },
      { h: 'Private houseboats and desert camps', p: ['A private kettuvallam with your own chef on Kerala’s backwaters, or a canvas suite in the dunes outside Jaisalmer.'] },
      { h: 'Wildlife lodges', p: ['Small lodges with expert naturalists turn a tiger safari into something more thoughtful and comfortable.'] },
    ], related: ['most-beautiful-places-rajasthan', 'kerala-backwaters-guide'],
  },
  {
    slug: 'two-week-india-itinerary', title: 'How to Plan a Two-Week India Holiday', category: 'Planning', minutes: 6, date: '2026-08-10',
    image: 'destinations/udaipur', description: 'Three proven two-week routes, and how to choose between them.',
    answer: 'Two weeks is enough for one region done well. Classic choices are the Golden Triangle plus Rajasthan, the Golden Triangle plus Varanasi and Kerala, or South India from Tamil Nadu to Kerala. Avoid trying to see the whole country — internal travel takes time.',
    body: [
      { h: 'Route one: Golden Triangle and Rajasthan', p: ['Delhi, Agra, Jaipur, Jodhpur and Udaipur, perhaps with Ranthambore. The most popular first trip.'] },
      { h: 'Route two: North and South', p: ['A week in Delhi, Agra, Jaipur and Varanasi, then fly south for a week in Kerala’s hills and backwaters.'] },
      { h: 'Route three: South India', p: ['Pondicherry, Madurai, Thekkady, Munnar, the backwaters and Kochi — temples, spice hills and a gentler pace.'] },
      { h: 'Planning tips', list: ['Fewer stops, longer stays: two or three nights each.', 'Use internal flights for long distances.', 'Keep a buffer day near the end.'] },
    ], related: ['first-time-travellers-guide', 'best-time-to-visit-india'],
  },
  {
    slug: 'india-visa-guide', title: 'India Visa Guide for International Travellers', category: 'Practical', minutes: 5, date: '2026-07-21',
    image: 'destinations/mumbai', description: 'How the Indian e-Visa works, who needs one and the mistakes to avoid.',
    answer: 'Most international tourists need a visa for India. Citizens of many countries, including the UK, USA, Canada, Australia, New Zealand and most of Europe, can apply online for an e-Tourist Visa at the official website indianvisaonline.gov.in, at least four days before arrival. Rules and fees change, so always check the official site.',
    body: [
      { h: 'Who needs a visa', p: ['Almost all foreign nationals need a visa, except citizens of Nepal and Bhutan. Overseas Citizens of India (OCI) cardholders do not need a visa.'] },
      { h: 'How the e-Visa works', p: ['Apply online, upload a passport-style photograph and a scan of your passport, and pay the fee. Approval is usually sent by email; print it and carry it. Several validity options are typically available for tourists.'] },
      { h: 'Avoid these mistakes', list: ['Using an unofficial website that charges extra fees.', 'A passport with less than six months’ validity.', 'A photo that does not meet the specification.', 'Arriving at an airport or port that does not accept e-Visas.'] },
      { h: 'Restricted areas', p: ['Some areas, including parts of Ladakh, Sikkim and Arunachal Pradesh, need an additional permit. We arrange these as part of your trip.'] },
    ], related: ['first-time-travellers-guide', 'what-to-pack-for-india'],
  },
  {
    slug: 'what-to-pack-for-india', title: 'What to Pack for an India Trip', category: 'Practical', minutes: 4, date: '2026-07-02',
    image: 'destinations/jaisalmer', description: 'A practical packing list for India’s climates, cultures and long travel days.',
    answer: 'Pack light, breathable clothing that covers shoulders and knees, a scarf or shawl for religious sites, comfortable shoes that slip on and off easily, a warm layer for winter evenings and the Himalaya, sun protection, insect repellent, basic medicines and a universal adaptor.',
    body: [
      { h: 'Clothing', list: ['Cotton and linen in neutral colours', 'Long skirts or trousers and covered shoulders for temples', 'A scarf or shawl — useful everywhere', 'A fleece or down jacket for desert nights, December–January in the north, and the Himalaya'] },
      { h: 'Essentials', list: ['Slip-on shoes for temple visits', 'Sunscreen, hat and sunglasses', 'Insect repellent', 'Hand sanitiser and tissues', 'Universal adaptor (India uses types C, D and M)', 'Copies of passport and visa'] },
    ], related: ['first-time-travellers-guide', 'travelling-safely-responsibly'],
  },
  {
    slug: 'travelling-safely-responsibly', title: 'Travelling Safely and Responsibly in India', category: 'Practical', minutes: 6, date: '2026-06-15',
    image: 'experiences/village', description: 'Sensible precautions, respectful behaviour and how to make sure your trip benefits local communities.',
    answer: 'Travel safely in India by following your government’s travel advice, using reputable drivers and guides, keeping valuables secure, drinking filtered water and dressing modestly. Travel responsibly by choosing locally owned hotels, paying fair prices, avoiding animal rides and asking before taking photographs.',
    body: [
      { h: 'Safety', p: ['India welcomes millions of international visitors every year. Take the same precautions you would in any large country: keep valuables out of sight, use registered taxis or your private driver, and be wary of unsolicited offers. Women travellers may receive unwanted attention — modest dress and travelling with a guide in busy places help.'] },
      { h: 'Respect', p: ['Ask before photographing people and especially at religious places. Some temples are open only to followers of the faith; your guide will advise.'] },
      { h: 'Responsible choices', list: ['Choose locally owned hotels and homestays where possible', 'Prefer jeep safaris to elephant rides', 'Refill water bottles from filtered supplies', 'Buy crafts directly from artisans'] },
    ], related: ['first-time-travellers-guide', 'india-visa-guide'],
  },
  {
    slug: 'best-wildlife-safaris-india', title: 'The Best Wildlife Safaris in India', category: 'Wildlife', minutes: 6, date: '2026-05-30',
    image: 'experiences/tiger-safari', description: 'Where to see tigers, rhinos, lions and snow leopards — and when to go.',
    answer: 'The best parks for tigers are Ranthambore, Bandhavgarh, Kanha and Tadoba, best from February to May. Kaziranga (November–April) is home to most of the world’s one-horned rhinos, Gir in Gujarat has the last Asiatic lions, and Ladakh’s Hemis National Park offers winter snow-leopard expeditions.',
    body: [
      { h: 'Tigers', p: ['Ranthambore combines tigers with ruins and lakes and is easy to add to the Golden Triangle. In central India, Bandhavgarh and Kanha offer excellent sightings and beautiful sal forest. Sightings are never guaranteed — three or more safaris greatly improve your chances.'] },
      { h: 'Rhinos and elephants', p: ['Kaziranga in Assam is a UNESCO site with remarkable densities of greater one-horned rhinos, plus elephants and wild water buffalo.'] },
      { h: 'Lions and snow leopards', p: ['Gir National Park in Gujarat is the only home of the Asiatic lion. For serious wildlife travellers, winter snow-leopard expeditions in Ladakh are unforgettable but demanding.'] },
      { h: 'Permits', p: ['Most parks limit daily vehicles and sell permits in advance against passport details. Book early, especially for March to May.'] },
    ], related: ['best-time-to-visit-india', 'best-luxury-experiences-india'],
  },
  {
    slug: 'kerala-backwaters-guide', title: 'Discovering Kerala’s Backwaters', category: 'Destinations', minutes: 5, date: '2026-05-08',
    image: 'destinations/alleppey', description: 'Houseboats, canoes and lakeside retreats — how to experience the backwaters well.',
    answer: 'Kerala’s backwaters are a network of lagoons, lakes and canals between Kochi and Kollam. The best way to experience them is an overnight private houseboat from Alleppey or Kumarakom, combined with a small canoe trip through the narrow village canals that larger boats cannot reach.',
    body: [
      { h: 'Houseboat or resort?', p: ['An overnight houseboat is the classic experience: cruise by day, moor by night and eat Keralan food cooked on board. A lakeside resort in Kumarakom is quieter and suits travellers who prefer more space.'] },
      { h: 'Go small', p: ['Spend a morning in a canoe or small country boat, gliding through narrow canals past village homes, churches and rice paddies.'] },
      { h: 'When to go', p: ['November to February is ideal. The monsoon is beautiful but wet.'] },
    ], related: ['best-time-to-visit-india', 'indian-food-every-traveller-should-try'],
  },
  {
    slug: 'indian-food-every-traveller-should-try', title: 'Indian Food Every Traveller Should Try', category: 'Food', minutes: 6, date: '2026-04-19',
    image: 'experiences/cooking', description: 'Regional dishes worth seeking out, from Old Delhi to the Kerala coast.',
    answer: 'Must-try Indian dishes include chole bhature and parathas in Delhi, Awadhi kebabs and biryani in Lucknow, dal baati churma in Rajasthan, Amritsari kulcha in Punjab, a thali in Gujarat, Goan fish curry, masala dosa in the south, appam with stew in Kerala, and Bengali sweets in Kolkata.',
    body: [
      { h: 'The north', list: ['Old Delhi parathas, chaat and jalebi', 'Amritsari kulcha and lassi', 'Lucknow’s galouti kebab and Awadhi biryani', 'Rajasthani dal baati churma and laal maas'] },
      { h: 'The west and south', list: ['Gujarati thali', 'Goan fish curry rice and bebinca', 'Masala dosa and filter coffee', 'Kerala appam with stew, and karimeen pollichathu'] },
      { h: 'The east', list: ['Kolkata’s rosogolla and mishti doi', 'Kathi rolls', 'Momos in Darjeeling and Sikkim'] },
    ], related: ['kerala-backwaters-guide', 'first-time-travellers-guide'],
  },
];

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
