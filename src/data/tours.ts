import { destinationBySlug } from './destinations';

export type Style =
  | 'luxury' | 'private' | 'family' | 'honeymoon' | 'solo' | 'senior'
  | 'small-group' | 'adventure' | 'cultural' | 'wildlife' | 'wellness';
export type Interest =
  | 'heritage' | 'wildlife' | 'beaches' | 'mountains' | 'spirituality'
  | 'food' | 'wellness' | 'culture' | 'adventure' | 'photography';

export const STYLE_LABELS: Record<Style, string> = {
  luxury: 'Luxury holidays', private: 'Private guided tours', family: 'Family holidays', honeymoon: 'Honeymoons',
  solo: 'Solo travel', senior: 'Senior travellers', 'small-group': 'Small group tours', adventure: 'Adventure holidays',
  cultural: 'Cultural tours', wildlife: 'Wildlife holidays', wellness: 'Wellness retreats',
};
export const INTEREST_LABELS: Record<Interest, string> = {
  heritage: 'History and heritage', wildlife: 'Wildlife', beaches: 'Beaches', mountains: 'Mountains',
  spirituality: 'Spirituality', food: 'Food', wellness: 'Yoga and wellness', culture: 'Living culture',
  adventure: 'Adventure', photography: 'Photography',
};

export interface Stop { d?: string; name?: string; n: number }
export interface Tour {
  slug: string;
  name: string;
  days: number;
  route: Stop[];
  image: string;
  intro: string;
  highlights: string[];
  styles: Style[];
  interests: Interest[];
  collections: string[];
  budget: 'comfort' | 'premium' | 'luxury';
  months: number[];
  featured?: boolean;
}

export const COLLECTIONS: Record<string, { name: string; title: string; intro: string }> = {
  luxury: { name: 'Luxury India tours', title: 'Luxury India Tours & Palace Holidays', intro: 'Palace hotels, private guides and unhurried pacing — India’s finest stays, joined by journeys planned to the hour.' },
  'golden-triangle': { name: 'Golden Triangle tours', title: 'Golden Triangle Tours: Delhi, Agra & Jaipur', intro: 'Delhi, Agra and Jaipur: the classic first journey through Mughal and Rajput India, with extensions to tigers, the Ganges or the lakes of Udaipur.' },
  rajasthan: { name: 'Rajasthan tours', title: 'Rajasthan Tours & Luxury Rajasthan Holidays', intro: 'Forts, palaces, desert camps and lake cities across the land of kings.' },
  'south-india': { name: 'South India tours', title: 'South India & Kerala Holiday Packages', intro: 'Backwaters, tea hills, temple towns and quiet beaches across Kerala, Tamil Nadu, Karnataka and Goa.' },
  himalayan: { name: 'Himalayan tours', title: 'Himalayan India Tours: Ladakh, Kashmir & Himachal', intro: 'Monasteries, high passes and mountain valleys from Kashmir to Ladakh and Himachal.' },
  wildlife: { name: 'Wildlife tours', title: 'India Wildlife Safari Tours', intro: 'Tigers in Ranthambore and the central Indian parks, rhinos in Kaziranga, and expert naturalists throughout.' },
  honeymoon: { name: 'Honeymoon tours', title: 'Luxury India Honeymoon Packages', intro: 'Lake palaces, houseboats and island beaches — romantic journeys with time to simply be together.' },
  family: { name: 'Family holidays', title: 'India Family Holidays', intro: 'Gentle pacing, hands-on experiences and family-friendly hotels for travellers of every age.' },
};

const t = (x: Omit<Tour, 'days'> & { days: number }): Tour => {
  const nights = x.route.reduce((s, r) => s + r.n, 0);
  if (nights + 1 !== x.days) console.warn(`[tours] ${x.slug}: ${nights} nights vs ${x.days} days`);
  return x;
};

export const tours: Tour[] = [
  t({ slug: 'golden-triangle', name: 'India’s Golden Triangle', days: 7, image: 'destinations/agra', featured: true,
    route: [{ d: 'new-delhi', n: 2 }, { d: 'agra', n: 1 }, { d: 'jaipur', n: 2 }, { d: 'new-delhi', n: 1 }],
    intro: 'The essential introduction to India: Mughal Delhi, the Taj Mahal at sunrise and the pink-walled bazaars of Jaipur, all with a private driver and expert local guides.',
    highlights: ['Sunrise at the Taj Mahal', 'Rickshaw ride through Old Delhi', 'Amber Fort and Jaipur’s City Palace', 'Abhaneri stepwell on the road to Jaipur'],
    styles: ['private', 'cultural', 'family', 'senior'], interests: ['heritage', 'culture', 'photography'],
    collections: ['golden-triangle'], budget: 'comfort', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'royal-rajasthan', name: 'Royal Rajasthan Experience', days: 12, image: 'destinations/jodhpur', featured: true,
    route: [{ d: 'new-delhi', n: 1 }, { d: 'jaipur', n: 2 }, { d: 'bikaner', n: 1 }, { d: 'jaisalmer', n: 2 }, { d: 'jodhpur', n: 2 }, { d: 'udaipur', n: 2 }, { d: 'new-delhi', n: 1 }],
    intro: 'A sweep across the land of kings: Jaipur’s palaces, Bikaner’s unconquered fort, a desert night outside Jaisalmer, blue Jodhpur and lakeside Udaipur.',
    highlights: ['Sunset camel ride in the Thar Desert', 'Mehrangarh Fort above the Blue City', 'Boat ride on Lake Pichola', 'Stays in heritage havelis and forts'],
    styles: ['private', 'cultural', 'luxury'], interests: ['heritage', 'culture', 'photography'],
    collections: ['rajasthan'], budget: 'premium', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'golden-triangle-ranthambore', name: 'Golden Triangle with Ranthambore', days: 10, image: 'experiences/tiger-safari',
    route: [{ d: 'new-delhi', n: 2 }, { d: 'agra', n: 1 }, { d: 'ranthambore', n: 2 }, { d: 'jaipur', n: 3 }, { d: 'new-delhi', n: 1 }],
    intro: 'Add tigers to the classic route. Two nights at a jungle lodge in Ranthambore, with safaris into one of the best parks in India for seeing a wild tiger.',
    highlights: ['Four jeep safaris in Ranthambore (subject to permits)', 'Taj Mahal at sunrise', 'Ranthambore Fort inside the park', 'A slower three nights in Jaipur'],
    styles: ['private', 'wildlife', 'family'], interests: ['wildlife', 'heritage', 'photography'],
    collections: ['golden-triangle', 'wildlife', 'family'], budget: 'premium', months: [10, 11, 12, 1, 2, 3, 4, 5] }),
  t({ slug: 'golden-triangle-varanasi', name: 'Golden Triangle with Varanasi', days: 10, image: 'destinations/varanasi',
    route: [{ d: 'new-delhi', n: 2 }, { d: 'agra', n: 2 }, { d: 'jaipur', n: 2 }, { d: 'varanasi', n: 3 }],
    intro: 'Pair the Mughal monuments with the spiritual heart of India: three nights on the Ganges for dawn boat rides, evening aarti and Sarnath.',
    highlights: ['Dawn boat ride on the Ganges', 'Evening aarti at Dashashwamedh Ghat', 'Sarnath, where the Buddha first taught', 'Fatehpur Sikri on the way to Jaipur'],
    styles: ['private', 'cultural', 'solo'], interests: ['spirituality', 'heritage', 'culture', 'photography'],
    collections: ['golden-triangle'], budget: 'premium', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'luxury-rajasthan-palaces', name: 'Luxury Rajasthan Palace Tour', days: 14, image: 'stays/heritage-palaces', featured: true,
    route: [{ d: 'new-delhi', n: 1 }, { d: 'jaipur', n: 3 }, { d: 'ranthambore', n: 2 }, { d: 'udaipur', n: 3 }, { d: 'jodhpur', n: 2 }, { d: 'jaisalmer', n: 2 }],
    intro: 'Rajasthan’s finest palace hotels, linked by private transfers and the occasional short flight, with time built in to enjoy where you stay.',
    highlights: ['Palace and lake-palace stays (subject to availability)', 'Private curator-led visit of Mehrangarh', 'Luxury tented camp in the dunes', 'Safaris in Ranthambore'],
    styles: ['luxury', 'private', 'honeymoon', 'senior'], interests: ['heritage', 'wildlife', 'culture'],
    collections: ['luxury', 'rajasthan'], budget: 'luxury', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'delhi-agra-jaipur-udaipur', name: 'Delhi, Agra, Jaipur and Udaipur', days: 10, image: 'destinations/udaipur',
    route: [{ d: 'new-delhi', n: 2 }, { d: 'agra', n: 1 }, { d: 'jaipur', n: 3 }, { d: 'udaipur', n: 3 }],
    intro: 'The Golden Triangle with a romantic finale: three nights in Udaipur among lakes, gardens and marble palaces.',
    highlights: ['Taj Mahal at sunrise', 'Block-printing in Bagru village', 'Sunset boat on Lake Pichola', 'City Palace, Udaipur'],
    styles: ['private', 'cultural', 'honeymoon', 'family'], interests: ['heritage', 'culture'],
    collections: ['golden-triangle', 'rajasthan'], budget: 'premium', months: [9, 10, 11, 12, 1, 2, 3] }),
  t({ slug: 'rajasthan-desert-safari', name: 'Rajasthan Desert Safari', days: 9, image: 'experiences/desert-camping',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'bikaner', n: 1 }, { d: 'jaisalmer', n: 3 }, { d: 'jodhpur', n: 2 }, { d: 'jaipur', n: 1 }],
    intro: 'Into the Thar: camel country around Bikaner, a night under the stars in the dunes and the golden fortress of Jaisalmer.',
    highlights: ['Overnight luxury desert camp', 'Camel breeding farm in Bikaner', 'Abandoned village of Kuldhara', 'Bishnoi villages near Jodhpur'],
    styles: ['adventure', 'private', 'small-group'], interests: ['adventure', 'culture', 'photography'],
    collections: ['rajasthan'], budget: 'comfort', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'rajasthan-heritage-culture', name: 'Rajasthan Heritage and Culture', days: 15, image: 'destinations/bundi',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'jaipur', n: 2 }, { d: 'bundi', n: 2 }, { d: 'udaipur', n: 3 }, { d: 'jodhpur', n: 2 }, { d: 'jaisalmer', n: 2 }, { d: 'pushkar', n: 1 }, { d: 'new-delhi', n: 1 }],
    intro: 'A deeper, slower Rajasthan with craft workshops, village walks, painted murals and music, plus the lesser-known towns of Bundi and Pushkar.',
    highlights: ['Bundi’s murals and stepwells', 'Miniature-painting class in Udaipur', 'Folk musicians in Jaisalmer', 'Sunrise at Pushkar’s ghats'],
    styles: ['cultural', 'private', 'solo', 'senior'], interests: ['culture', 'heritage', 'photography'],
    collections: ['rajasthan'], budget: 'premium', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'kerala-backwaters-nature', name: 'Kerala Backwaters and Nature', days: 8, image: 'destinations/kerala', featured: true,
    route: [{ d: 'kochi', n: 2 }, { d: 'munnar', n: 2 }, { d: 'thekkady', n: 1 }, { d: 'alleppey', n: 1 }, { d: 'kumarakom', n: 1 }],
    intro: 'Kerala in a week: historic Fort Kochi, misty tea hills, spice gardens and a private overnight houseboat on the backwaters.',
    highlights: ['Private overnight houseboat', 'Tea estate walk in Munnar', 'Spice plantation in Thekkady', 'Kathakali performance in Kochi'],
    styles: ['private', 'family', 'honeymoon', 'wellness'], interests: ['wellness', 'food', 'culture'],
    collections: ['south-india', 'family'], budget: 'comfort', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'incredible-south-india', name: 'Incredible South India', days: 14, image: 'destinations/madurai',
    route: [{ d: 'pondicherry', n: 2 }, { d: 'madurai', n: 2 }, { d: 'thekkady', n: 2 }, { d: 'munnar', n: 2 }, { d: 'alleppey', n: 1 }, { d: 'kochi', n: 2 }, { d: 'kovalam', n: 2 }],
    intro: 'From the French quarter of Pondicherry through Tamil temple cities to Kerala’s hills, backwaters and beaches.',
    highlights: ['Night ceremony at Meenakshi Temple', 'Auroville and White Town', 'Houseboat on the backwaters', 'Beach time in Kovalam'],
    styles: ['private', 'cultural'], interests: ['heritage', 'culture', 'beaches', 'food'],
    collections: ['south-india'], budget: 'premium', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'kerala-goa-escape', name: 'Kerala and Goa Escape', days: 12, image: 'destinations/goa',
    route: [{ d: 'kochi', n: 2 }, { d: 'munnar', n: 2 }, { d: 'alleppey', n: 1 }, { d: 'kumarakom', n: 2 }, { d: 'goa', n: 4 }],
    intro: 'Hills and backwaters in Kerala, then four relaxed nights on a quieter Goan beach.',
    highlights: ['Houseboat cruise', 'Lakeside resort in Kumarakom', 'Fontainhas Latin Quarter', 'South Goa beaches'],
    styles: ['honeymoon', 'family', 'private'], interests: ['beaches', 'wellness', 'food'],
    collections: ['south-india', 'honeymoon', 'family'], budget: 'premium', months: [11, 12, 1, 2, 3] }),
  t({ slug: 'goa-beach-heritage', name: 'Goa Beach and Heritage Holiday', days: 7, image: 'experiences/beaches',
    route: [{ d: 'goa', n: 4 }, { d: 'hampi', n: 2 }],
    intro: 'Portuguese churches, spice farms and beaches in Goa, with a short journey inland to the extraordinary ruins of Hampi.',
    highlights: ['Old Goa’s UNESCO churches', 'Spice farm lunch', 'Sunrise over Hampi’s boulders', 'Coracle ride on the Tungabhadra'],
    styles: ['family', 'private', 'solo'], interests: ['beaches', 'heritage', 'food'],
    collections: ['south-india', 'family'], budget: 'comfort', months: [11, 12, 1, 2] }),
  t({ slug: 'himalayan-discovery', name: 'Himalayan Discovery', days: 12, image: 'destinations/manali',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'shimla', n: 2 }, { d: 'manali', n: 3 }, { d: 'dharamshala', n: 3 }, { d: 'amritsar', n: 2 }],
    intro: 'Toy trains, cedar forests and Tibetan culture across Himachal, finishing at the Golden Temple in Amritsar.',
    highlights: ['Kalka–Shimla railway', 'Day hikes in the Kullu valley', 'Tibetan culture in McLeod Ganj', 'Golden Temple at night'],
    styles: ['private', 'adventure', 'family'], interests: ['mountains', 'spirituality', 'culture'],
    collections: ['himalayan'], budget: 'comfort', months: [3, 4, 5, 6, 9, 10, 11] }),
  t({ slug: 'shimla-manali-adventure', name: 'Shimla and Manali Adventure', days: 8, image: 'destinations/shimla',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'shimla', n: 2 }, { d: 'manali', n: 3 }, { d: 'new-delhi', n: 1 }],
    intro: 'A short, active mountain break: colonial Shimla, then hiking, paragliding and the Atal Tunnel from Manali.',
    highlights: ['Toy train to Shimla', 'Solang Valley', 'Through the Atal Tunnel to Lahaul', 'Old Manali cafés'],
    styles: ['adventure', 'family', 'solo'], interests: ['mountains', 'adventure'],
    collections: ['himalayan', 'family'], budget: 'comfort', months: [3, 4, 5, 6, 9, 10, 11] }),
  t({ slug: 'ladakh-expedition', name: 'Ladakh Expedition', days: 10, image: 'destinations/ladakh', featured: true,
    route: [{ d: 'leh', n: 3 }, { d: 'ladakh', n: 5 }, { d: 'new-delhi', n: 1 }],
    intro: 'Acclimatise in Leh, then cross Khardung La to the Nubra dunes and camp beside the shifting blues of Pangong Tso.',
    highlights: ['Morning prayers at Thiksey', 'Khardung La pass', 'Camp at Pangong Tso', 'Bactrian camels in Nubra'],
    styles: ['adventure', 'private', 'small-group'], interests: ['mountains', 'adventure', 'photography', 'spirituality'],
    collections: ['himalayan'], budget: 'premium', months: [6, 7, 8, 9] }),
  t({ slug: 'kashmir-paradise', name: 'Kashmir Paradise', days: 8, image: 'destinations/srinagar',
    route: [{ d: 'srinagar', n: 3 }, { d: 'gulmarg', n: 1 }, { d: 'pahalgam', n: 2 }, { d: 'srinagar', n: 1 }],
    intro: 'Heritage houseboats on Dal Lake, Mughal gardens and the high meadows of Gulmarg and Pahalgam.',
    highlights: ['Houseboat stay on Dal Lake', 'Shikara to the floating market', 'Gulmarg Gondola', 'Wazwan feast'],
    styles: ['honeymoon', 'family', 'private'], interests: ['mountains', 'food', 'photography'],
    collections: ['himalayan', 'honeymoon'], budget: 'comfort', months: [4, 5, 6, 7, 8, 9, 10] }),
  t({ slug: 'spiritual-india', name: 'Spiritual India Journey', days: 12, image: 'experiences/spiritual',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'amritsar', n: 2 }, { d: 'rishikesh', n: 3 }, { d: 'haridwar', n: 1 }, { d: 'varanasi', n: 3 }, { d: 'new-delhi', n: 1 }],
    intro: 'Sikh, Hindu, Buddhist and Sufi India: the Golden Temple, yoga by the Ganges in Rishikesh and the eternal rituals of Varanasi.',
    highlights: ['Langar at the Golden Temple', 'Private yoga in Rishikesh', 'Aarti at Har Ki Pauri', 'Sunrise on the Ganges'],
    styles: ['wellness', 'solo', 'cultural', 'private'], interests: ['spirituality', 'wellness', 'culture'],
    collections: [], budget: 'comfort', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'buddhist-heritage-trail', name: 'Buddhist Heritage Trail', days: 10, image: 'destinations/varanasi',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'varanasi', n: 2 }, { name: 'Bodh Gaya', n: 3 }, { name: 'Rajgir and Nalanda', n: 1 }, { name: 'Kushinagar', n: 1 }, { d: 'lucknow', n: 1 }],
    intro: 'Follow the life of the Buddha: Sarnath, the Mahabodhi Temple at Bodh Gaya, the ruins of Nalanda university and Kushinagar.',
    highlights: ['Mahabodhi Temple (UNESCO)', 'Sarnath', 'Nalanda Mahavihara (UNESCO)', 'Meditation at Bodh Gaya'],
    styles: ['cultural', 'senior', 'small-group', 'private'], interests: ['spirituality', 'heritage'],
    collections: [], budget: 'comfort', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'tiger-safari', name: 'India’s Tiger Safari Experience', days: 12, image: 'destinations/bandhavgarh', featured: true,
    route: [{ d: 'new-delhi', n: 1 }, { d: 'ranthambore', n: 3 }, { d: 'bandhavgarh', n: 3 }, { d: 'kanha', n: 3 }, { d: 'new-delhi', n: 1 }],
    intro: 'Three of India’s best tiger reserves with expert naturalists, small jungle lodges and well-planned safari permits.',
    highlights: ['Up to 14 jeep safaris (subject to permits)', 'Naturalist-led walks', 'Barasingha in Kanha', 'Ranthambore Fort'],
    styles: ['wildlife', 'private', 'luxury'], interests: ['wildlife', 'photography'],
    collections: ['wildlife'], budget: 'premium', months: [10, 11, 12, 1, 2, 3, 4, 5] }),
  t({ slug: 'northeast-india-discovery', name: 'Northeast India Discovery', days: 14, image: 'destinations/meghalaya',
    route: [{ d: 'meghalaya', n: 3 }, { d: 'kaziranga', n: 3 }, { d: 'assam', n: 3 }, { d: 'sikkim', n: 4 }],
    intro: 'India’s least-visited frontier: living root bridges, one-horned rhinos, river-island monasteries and Himalayan Sikkim.',
    highlights: ['Living root bridges of Meghalaya', 'Rhino safaris in Kaziranga', 'Majuli river island', 'Rumtek Monastery'],
    styles: ['adventure', 'cultural', 'private', 'wildlife'], interests: ['culture', 'wildlife', 'mountains', 'adventure'],
    collections: ['wildlife'], budget: 'premium', months: [10, 11, 12, 1, 2, 3, 4] }),
  t({ slug: 'andaman-island-escape', name: 'Andaman Island Escape', days: 7, image: 'destinations/andaman',
    route: [{ d: 'andaman', n: 6 }],
    intro: 'Port Blair’s history, then the beaches and reefs of Swaraj Dweep (Havelock) and Shaheed Dweep (Neil).',
    highlights: ['Radhanagar Beach', 'Snorkelling or diving', 'Mangrove kayaking', 'Cellular Jail'],
    styles: ['honeymoon', 'family'], interests: ['beaches', 'adventure'],
    collections: ['honeymoon', 'family'], budget: 'premium', months: [11, 12, 1, 2, 3, 4] }),
  t({ slug: 'indian-culinary-journey', name: 'Indian Culinary Journey', days: 12, image: 'experiences/cooking',
    route: [{ d: 'new-delhi', n: 2 }, { d: 'amritsar', n: 2 }, { d: 'lucknow', n: 2 }, { d: 'kochi', n: 3 }, { d: 'alleppey', n: 1 }, { d: 'kumarakom', n: 1 }],
    intro: 'Eat your way across India: Old Delhi’s street food, Punjabi dhabas, Awadhi kebabs and Kerala’s spice coast.',
    highlights: ['Home-cooking lessons with local families', 'Langar at the Golden Temple', 'Awadhi kebab trail', 'Spice-market visits in Kochi'],
    styles: ['cultural', 'private', 'solo'], interests: ['food', 'culture'],
    collections: [], budget: 'premium', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'luxury-india-honeymoon', name: 'Luxury India Honeymoon', days: 14, image: 'destinations/udaipur',
    route: [{ d: 'new-delhi', n: 1 }, { d: 'agra', n: 1 }, { d: 'udaipur', n: 3 }, { d: 'kumarakom', n: 2 }, { d: 'alleppey', n: 1 }, { d: 'andaman', n: 5 }],
    intro: 'The Taj at dawn, a lake palace in Udaipur, a private houseboat in Kerala and five nights on an Andaman beach.',
    highlights: ['Private sunset cruise in Udaipur', 'Couples’ Ayurveda', 'Private houseboat', 'Beach villa on Havelock'],
    styles: ['honeymoon', 'luxury', 'private'], interests: ['beaches', 'wellness', 'heritage'],
    collections: ['honeymoon', 'luxury'], budget: 'luxury', months: [11, 12, 1, 2, 3] }),
  t({ slug: 'grand-india-discovery', name: 'Grand India Discovery', days: 21, image: 'destinations/jaipur', featured: true,
    route: [{ d: 'new-delhi', n: 2 }, { d: 'agra', n: 1 }, { d: 'jaipur', n: 2 }, { d: 'jodhpur', n: 2 }, { d: 'udaipur', n: 2 }, { d: 'varanasi', n: 2 }, { d: 'mumbai', n: 2 }, { d: 'kochi', n: 2 }, { d: 'munnar', n: 2 }, { d: 'alleppey', n: 1 }, { d: 'kumarakom', n: 2 }],
    intro: 'Three weeks from the Mughal north and Rajput west to the Ganges, Mumbai and the green south.',
    highlights: ['Taj Mahal and Rajasthan’s great forts', 'Varanasi at dawn', 'Mumbai’s Art Deco and markets', 'Kerala’s hills and backwaters'],
    styles: ['private', 'cultural', 'senior'], interests: ['heritage', 'culture', 'food', 'spirituality'],
    collections: [], budget: 'premium', months: [10, 11, 12, 1, 2, 3] }),
  t({ slug: 'ultimate-india-experience', name: 'The Ultimate India Experience', days: 30, image: 'destinations/jaisalmer',
    route: [{ d: 'new-delhi', n: 2 }, { d: 'amritsar', n: 2 }, { d: 'rishikesh', n: 2 }, { d: 'agra', n: 1 }, { d: 'ranthambore', n: 2 }, { d: 'jaipur', n: 2 }, { d: 'jaisalmer', n: 2 }, { d: 'jodhpur', n: 2 }, { d: 'udaipur', n: 2 }, { d: 'varanasi', n: 2 }, { d: 'kochi', n: 2 }, { d: 'munnar', n: 2 }, { d: 'alleppey', n: 1 }, { d: 'kumarakom', n: 1 }, { d: 'goa', n: 3 }, { d: 'mumbai', n: 1 }],
    intro: 'A month for the full sweep of India: the Golden Temple, the Himalayan foothills, tigers, desert, the Ganges, the backwaters and the beach.',
    highlights: ['Sixteen destinations at an unhurried pace', 'Tigers in Ranthambore', 'Desert camp near Jaisalmer', 'Beach finale in Goa'],
    styles: ['private', 'luxury', 'cultural'], interests: ['heritage', 'wildlife', 'spirituality', 'beaches', 'food', 'culture'],
    collections: ['luxury'], budget: 'luxury', months: [10, 11, 12, 1, 2, 3] }),
];

export const tourBySlug: Record<string, Tour> = Object.fromEntries(tours.map((x) => [x.slug, x]));

export const stopName = (s: Stop) => (s.d ? destinationBySlug[s.d]?.name ?? s.d : s.name ?? '');
export const routeLabel = (tour: Tour) => {
  const names: string[] = [];
  tour.route.forEach((s) => { const n = stopName(s); if (names[names.length - 1] !== n) names.push(n); });
  return names;
};

export interface Day { day: number; title: string; body: string; overnight?: string }

/** Builds a readable day-by-day itinerary from the route and destination data. */
export function buildItinerary(tour: Tour): Day[] {
  const days: Day[] = [];
  let n = 1;
  let carry = ''; // a morning experience carried from a one-night stop into the next travel day
  const lc = (x: string) => x;
  tour.route.forEach((stop, i) => {
    const dest = stop.d ? destinationBySlug[stop.d] : undefined;
    const name = stopName(stop);
    const sights = dest ? [...dest.attractions] : [];
    const exps = dest ? [...dest.experiences] : [];
    const prev = i > 0 ? stopName(tour.route[i - 1]) : '';
    const isReturn = i > 0 && tour.route.slice(0, i).some((p) => stopName(p) === name);
    for (let k = 0; k < stop.n; k++) {
      if (k === 0) {
        let title: string, body: string;
        if (i === 0) {
          title = `Arrive in ${name}`;
          body = `Your driver meets you at arrivals and takes you to your hotel. The rest of the day is yours to rest after the journey${dest ? `; if you have energy, a gentle evening walk is a good introduction to ${name}.` : '.'}`;
        } else if (isReturn) {
          title = `Return to ${name}`;
          body = `${carry ? `Begin early: ${lc(carry)}. ` : ''}Return to ${name} for a final night, with time for last-minute shopping or a farewell dinner your specialist can reserve.`;
        } else {
          title = `${prev} to ${name}`;
          const lead = carry ? `Begin early: ${lc(carry)}. Then continue` : 'Continue';
          body = `${lead} to ${name} by private car, train or short flight, depending on the route.${dest ? ' ' + dest.tagline + '.' : ''}`;
          if (stop.n === 1 && sights.length) {
            body += ` After check-in, visit ${sights.splice(0, 2).join(' and ')} with your guide.`;
          } else if (exps[0]) {
            body += ` Settle in. Later: ${lc(exps.shift()!)}.`;
          } else body += ' Check in and settle in.';
        }
        carry = '';
        days.push({ day: n++, title, body, overnight: name });
      } else {
        const pick = sights.splice(0, 2);
        const exp = exps.shift();
        days.push({
          day: n++,
          title: pick.length ? `${name}: ${pick[0].replace(/\s*\(.*?\)/g, '')}` : `${name} at your own pace`,
          body: pick.length
            ? `Explore with your private guide, visiting ${pick.join(' and ')}.${exp ? ` Later: ${lc(exp)}.` : ''}`
            : exp ? `${exp}. The rest of the day is free.` : 'A free day to rest, wander or add an optional experience.',
          overnight: name,
        });
      }
    }
    if (stop.n === 1 && exps[0] && !isReturn) carry = exps[0];
  });
  days.push({ day: n, title: 'Departure', body: `${carry ? `If your flight allows: ${lc(carry)}. ` : ''}Transfer to the airport for your onward or international flight, or extend your journey — your specialist can suggest options.` });
  return days;
}

export const BUDGET_LABELS = { comfort: 'comfortable 4★ and heritage', premium: 'boutique and 5★', luxury: 'palace and finest 5★' };
