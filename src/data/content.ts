// Experiences, accommodation types, seasonal guide, FAQs and sample testimonials.

export interface Experience { slug: string; name: string; image: string; line: string; where: string[]; tours: string[] }
export const experiences: Experience[] = [
  { slug: 'palace-stays', name: 'Royal palace stays', image: 'experiences/palace-stays', line: 'Sleep where maharajas once held court, in palaces still owned by their families.', where: ['jodhpur', 'udaipur', 'jaipur'], tours: ['luxury-rajasthan-palaces', 'royal-rajasthan'] },
  { slug: 'tiger-safaris', name: 'Tiger and wildlife safaris', image: 'experiences/tiger-safari', line: 'Dawn jeep drives through sal forest with naturalists who read every alarm call.', where: ['ranthambore', 'bandhavgarh', 'kanha', 'kaziranga'], tours: ['tiger-safari', 'golden-triangle-ranthambore'] },
  { slug: 'himalayan-trekking', name: 'Himalayan trekking', image: 'experiences/himalayan-trekking', line: 'Village-to-village walks in Ladakh and Himachal, with homestays on the way.', where: ['ladakh', 'spiti-valley', 'manali'], tours: ['ladakh-expedition', 'himalayan-discovery'] },
  { slug: 'desert-camping', name: 'Desert camping', image: 'experiences/desert-camping', line: 'A camel ride to the dunes at sunset, then dinner and folk music under the stars.', where: ['jaisalmer', 'bikaner'], tours: ['rajasthan-desert-safari'] },
  { slug: 'houseboats', name: 'Kerala houseboat journeys', image: 'experiences/houseboats', line: 'Drift through palm-lined canals on a private kettuvallam with your own cook.', where: ['alleppey', 'kumarakom'], tours: ['kerala-backwaters-nature'] },
  { slug: 'cooking', name: 'Indian cooking experiences', image: 'experiences/cooking', line: 'Cook in family kitchens, from Rajasthani dal baati to Keralan fish curry.', where: ['jaipur', 'kochi', 'lucknow'], tours: ['indian-culinary-journey'] },
  { slug: 'spice-markets', name: 'Food and spice markets', image: 'experiences/spice-markets', line: 'Asia’s largest spice market in Old Delhi, and the old warehouses of Kochi.', where: ['new-delhi', 'kochi'], tours: ['indian-culinary-journey'] },
  { slug: 'yoga-ayurveda', name: 'Yoga and Ayurveda retreats', image: 'experiences/yoga-ayurveda', line: 'Private teachers in Rishikesh and doctor-led Ayurveda programmes in Kerala.', where: ['rishikesh', 'kerala', 'kovalam'], tours: ['spiritual-india'] },
  { slug: 'spiritual', name: 'Spiritual experiences', image: 'experiences/spiritual', line: 'Evening aarti on the Ganges, langar at the Golden Temple and monastery prayers.', where: ['varanasi', 'amritsar', 'leh'], tours: ['spiritual-india', 'buddhist-heritage-trail'] },
  { slug: 'village-tourism', name: 'Village and rural tourism', image: 'experiences/village', line: 'Meet farmers, potters and herders; eat at their table and walk their fields.', where: ['jodhpur', 'meghalaya', 'spiti-valley'], tours: ['rajasthan-heritage-culture'] },
  { slug: 'heritage-walks', name: 'Heritage walking tours', image: 'destinations/new-delhi', line: 'Old Delhi, Ahmedabad, Kolkata and Fort Kochi with historians and storytellers.', where: ['new-delhi', 'gujarat', 'kolkata', 'kochi'], tours: ['golden-triangle'] },
  { slug: 'arts-crafts', name: 'Traditional arts and crafts', image: 'people/street-musician', line: 'Block-printing, miniature painting and weaving workshops with master artisans.', where: ['jaipur', 'udaipur', 'rann-of-kutch', 'odisha'], tours: ['rajasthan-heritage-culture'] },
  { slug: 'luxury-trains', name: 'Luxury train journeys', image: 'experiences/luxury-trains', line: 'Palace-on-rails journeys across Rajasthan, plus UNESCO mountain railways.', where: ['jaipur', 'shimla', 'darjeeling', 'ooty'], tours: ['luxury-rajasthan-palaces'] },
  { slug: 'tea-plantations', name: 'Tea plantation experiences', image: 'destinations/munnar', line: 'Stay in planters’ bungalows and taste first-flush tea where it is grown.', where: ['darjeeling', 'munnar', 'assam'], tours: ['northeast-india-discovery', 'kerala-backwaters-nature'] },
  { slug: 'photography', name: 'Photography tours', image: 'experiences/photography', line: 'Golden-hour timing, local fixers and the patience great pictures need.', where: ['ladakh', 'varanasi', 'pushkar'], tours: ['ladakh-expedition'] },
  { slug: 'festivals', name: 'Indian festivals', image: 'experiences/festivals', line: 'Holi, Diwali, Durga Puja and the Pushkar fair — planned well ahead.', where: ['varanasi', 'kolkata', 'pushkar'], tours: ['golden-triangle-varanasi'] },
  { slug: 'beaches-islands', name: 'Beaches and island escapes', image: 'experiences/beaches', line: 'South Goa’s quiet coves, Kerala’s cliffs and the reefs of the Andamans.', where: ['goa', 'andaman', 'kovalam'], tours: ['andaman-island-escape', 'kerala-goa-escape'] },
];

export interface StayType { slug: string; name: string; image: string; line: string; where: string }
export const stays: StayType[] = [
  { slug: 'heritage-palaces', name: 'Heritage palaces', image: 'stays/heritage-palaces', line: 'Former royal residences, many still run by the families who built them.', where: 'Udaipur, Jodhpur, Jaipur' },
  { slug: 'luxury-hotels', name: 'Luxury hotels', image: 'stays/luxury-hotels', line: 'India’s grandest city hotels, with long histories and impeccable service.', where: 'Mumbai, Delhi, Agra' },
  { slug: 'boutique-hotels', name: 'Boutique hotels and havelis', image: 'stays/boutique-hotels', line: 'Restored merchant mansions with a handful of rooms around painted courtyards.', where: 'Shekhawati, Jaipur, Kochi' },
  { slug: 'desert-camps', name: 'Desert camps', image: 'experiences/desert-camping', line: 'Canvas suites in the Thar, with lantern-lit dinners and silence.', where: 'Jaisalmer, Bikaner' },
  { slug: 'jungle-lodges', name: 'Jungle lodges', image: 'stays/jungle-lodges', line: 'Small, naturalist-led lodges on the edge of India’s great tiger reserves.', where: 'Ranthambore, Bandhavgarh, Kanha' },
  { slug: 'himalayan-resorts', name: 'Himalayan retreats', image: 'stays/himalayan-resorts', line: 'Mountain lodges and spa retreats with views of snow peaks.', where: 'Himachal, Ladakh, Sikkim' },
  { slug: 'beach-resorts', name: 'Beach resorts', image: 'stays/beach-resorts', line: 'From clifftop Ayurveda retreats to barefoot villas on the Andaman sea.', where: 'Goa, Kerala, Andamans' },
  { slug: 'houseboats', name: 'Houseboats', image: 'stays/houseboats', line: 'Carved cedar houseboats in Srinagar; thatched kettuvallams in Kerala.', where: 'Srinagar, Alleppey' },
  { slug: 'homestays', name: 'Traditional homestays', image: 'stays/homestays', line: 'Stay with families in mountain villages, tea estates and old Kerala homes.', where: 'Ladakh, Meghalaya, Kerala' },
];

export interface Month { m: number; name: string; summary: string; go: string[]; events: string[]; avoid?: string }
export const months: Month[] = [
  { m: 1, name: 'January', summary: 'Peak season across the plains and south: dry, sunny days and cool nights. Snow in Kashmir and Himachal.', go: ['jaipur', 'kerala', 'goa', 'rann-of-kutch', 'gulmarg', 'kaziranga'], events: ['Bikaner Camel Festival', 'Pongal harvest festival (Tamil Nadu, mid-January)', 'Republic Day parade, Delhi (26 January)'], avoid: 'Ladakh and Spiti — most roads are closed.' },
  { m: 2, name: 'February', summary: 'Perhaps the best all-round month. Warm days in Rajasthan and Kerala; tiger sightings start to improve.', go: ['udaipur', 'jaisalmer', 'khajuraho', 'kochi', 'andaman', 'ranthambore'], events: ['Jaisalmer Desert Festival', 'Khajuraho Dance Festival', 'Losar (Tibetan New Year), varies'] },
  { m: 3, name: 'March', summary: 'Spring heat begins in the north. Holi colours the plains; wildlife viewing is excellent.', go: ['bandhavgarh', 'kanha', 'varanasi', 'darjeeling', 'munnar', 'andaman'], events: ['Holi (date varies, February/March)', 'Rhododendrons start in Sikkim'] },
  { m: 4, name: 'April', summary: 'Hot on the plains — time to head for the hills or the parks, where waterholes draw the wildlife out.', go: ['shimla', 'dharamshala', 'srinagar', 'sikkim', 'ranthambore', 'darjeeling'], events: ['Tulip Garden, Srinagar (early April)', 'Baisakhi (Punjab, mid-April)'] },
  { m: 5, name: 'May', summary: 'The hottest month in central and northern India. Himalayan valleys open up; Ladakh begins its season.', go: ['manali', 'mussoorie', 'leh', 'gulmarg', 'pahalgam', 'ooty'], events: ['Buddha Purnima (April/May)'], avoid: 'Rajasthan and Delhi by day — temperatures above 40°C are common.' },
  { m: 6, name: 'June', summary: 'Ladakh and Spiti come into their own while the monsoon reaches Kerala and the west coast.', go: ['ladakh', 'leh', 'spiti-valley', 'srinagar', 'manali'], events: ['Hemis Tsechu festival, Ladakh (June/July)', 'Monsoon arrival in Kerala (early June)'] },
  { m: 7, name: 'July', summary: 'Monsoon across most of India: lush, dramatic and quiet. Ideal for Ladakh and monsoon Ayurveda in Kerala.', go: ['ladakh', 'spiti-valley', 'kerala'], events: ['Ayurveda season in Kerala', 'Teej (Rajasthan, July/August)'], avoid: 'Tiger reserve core zones (closed) and Goa’s beaches.' },
  { m: 8, name: 'August', summary: 'Green landscapes and fewer visitors. The high Himalaya is at its best.', go: ['ladakh', 'spiti-valley', 'udaipur', 'kerala'], events: ['Nehru Trophy Boat Race, Alleppey', 'Independence Day (15 August)', 'Onam (Kerala, August/September)'] },
  { m: 9, name: 'September', summary: 'The monsoon retreats. Lakes are full in Udaipur, and the last clear days in Ladakh.', go: ['udaipur', 'ladakh', 'srinagar', 'mysore', 'dharamshala'], events: ['Ganesh Chaturthi (Mumbai)', 'Ziro Music Festival (Arunachal)'] },
  { m: 10, name: 'October', summary: 'Season opens everywhere. Clear Himalayan views, festivals and green countryside after the rains.', go: ['jaipur', 'darjeeling', 'sikkim', 'agra', 'varanasi', 'ranthambore'], events: ['Durga Puja (Kolkata)', 'Dussehra (Mysore Dasara)', 'Diwali (October or November)', 'Parks reopen 1 October'] },
  { m: 11, name: 'November', summary: 'Ideal weather across most of India, and the season of lights and fairs.', go: ['pushkar', 'varanasi', 'jodhpur', 'goa', 'rann-of-kutch', 'hampi'], events: ['Pushkar Camel Fair', 'Dev Deepawali, Varanasi', 'Kartik Purnima ghat celebrations'] },
  { m: 12, name: 'December', summary: 'Peak season with cool, bright days and festive beaches. Book well ahead for the holidays.', go: ['goa', 'kerala', 'jaipur', 'rann-of-kutch', 'andaman', 'gulmarg'], events: ['Rann Utsav (Kutch)', 'Christmas in Goa and Kochi', 'Hornbill Festival (Nagaland)'] },
];

export const services = [
  { title: 'Itineraries built around you', body: 'Every journey starts with a conversation, not a brochure. Dates, pace, hotels and interests are yours to shape.' },
  { title: 'Local destination expertise', body: 'Our specialists are based in India and know each route, hotel and guide personally.' },
  { title: 'Private transport', body: 'A dedicated, experienced driver in a comfortable air-conditioned vehicle, with trains and flights where they save time.' },
  { title: 'English-speaking guides', body: 'Licensed local guides in each city, chosen for knowledge and good company.' },
  { title: 'Carefully chosen hotels', body: 'Heritage havelis, palaces, lodges and boutique hotels, selected for character and comfort.' },
  { title: 'Met on arrival', body: 'A representative meets you at the airport and stays in touch through your first evening.' },
  { title: 'Flexible planning', body: 'Change your mind before you travel and we will reshape the route with you.' },
  { title: 'Help throughout', body: 'A local contact on WhatsApp, every day of your journey.' },
];

export const faqs = [
  { q: 'Do I need a visa to visit India?', a: 'Most international visitors need a visa. Citizens of the UK, USA, Canada, Australia, New Zealand and most of Europe can apply online for an e-Visa through the official Government of India website (indianvisaonline.gov.in). Apply at least four days before arrival and use only the official site.' },
  { q: 'When is the best time to visit India?', a: 'For most of India — Rajasthan, the Golden Triangle, Kerala and Goa — October to March is best. The Himalayan regions of Ladakh and Spiti are best from June to September, and the hill stations from March to June.' },
  { q: 'Are your tours private?', a: 'Yes. Unless you choose a small-group departure, every journey is private: your own vehicle, driver and guides, on your dates.' },
  { q: 'Can I change an itinerary on this website?', a: 'All our itineraries are starting points. Your specialist will adjust destinations, hotels, pace and length to suit you.' },
  { q: 'Is India safe for international travellers?', a: 'Millions of international visitors travel in India each year without problems. As anywhere, take sensible precautions, follow your government’s travel advice and your guide’s local knowledge. Our team is available throughout your trip.' },
  { q: 'What is included in a tour?', a: 'Typically accommodation, breakfast, private transport with driver, guided sightseeing, monument entrance fees and airport transfers. International flights, visas and travel insurance are not included. Your proposal will list exact inclusions.' },
  { q: 'How much does a tailor-made India journey cost?', a: 'Every journey is designed individually, so the cost depends on your dates, route, hotels and group size. Tell us what you have in mind and we will send a personal proposal, with no obligation.' },
  { q: 'Can you cater for dietary or accessibility needs?', a: 'Yes. Tell us about dietary requirements, mobility or health needs when you enquire and we will plan hotels, vehicles and pacing accordingly.' },
];

/** SAMPLE testimonials for layout only. Replace with verified reviews before launch. */
export const sampleStories = [
  { name: 'Sample traveller', country: 'United Kingdom', tour: 'Royal Rajasthan Experience', quote: 'Placeholder review — a short, specific traveller story will appear here once verified reviews are collected.', image: 'destinations/udaipur' },
  { name: 'Sample traveller', country: 'United States', tour: 'Kerala Backwaters and Nature', quote: 'Placeholder review — we will only publish real feedback from real guests, with their permission.', image: 'destinations/alleppey' },
  { name: 'Sample traveller', country: 'Australia', tour: 'India’s Tiger Safari Experience', quote: 'Placeholder review — this space can hold a quote, a photograph and a link to the original review.', image: 'destinations/ranthambore' },
];
