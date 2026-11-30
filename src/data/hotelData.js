export const BUSINESS_INFO = {
  name: 'ARITEES GLOBAL CONCEPT',
  subtitle: 'HOTEL & EVENT CENTER',
  motto: 'COMFORT | CLASS | CONVENIENCE',
  scriptTagline: 'Your Perfect Venue for Every Occasion',
  phoneDisplayPrimary: '0803 333 3736',
  phoneRawPrimary: '+2348033333736',
  phoneDisplaySecondary: '0805 458 5809',
  phoneRawSecondary: '+2348054585809',
  phonePairFlyer: '08033333736, 08054585809',
  whatsappNumber: '2348054585809',
  whatsappUrl: 'https://wa.me/2348054585809',
  email: 'reservations@ariteesglobalconcept.com',
  address: 'Adaba Along Apete Akufo Road, Orisun Area, Nigeria',
  addressShort: 'Adaba Along Apete Akufo Road, Orisun Area',
};

export const IMAGES = {
  flyer: '/assets/aistudio/IMG-20261118-WA0002_1f8b3a80.jpg',
  luxuryBedroom: '/src/assets/images/luxury_hotel_bedroom_1796030624444.jpg',
  executiveSuite: '/src/assets/images/executive_ocean_suite_1796030624609.jpg',
  fineDining: '/src/assets/images/nigerian_fine_dining_restaurant_1796032309405.jpg',
  guestsLounge: '/src/assets/images/nigerian_guests_lounge_1796032310025.jpg',
};

export const ROOMS = [
  {
    id: 'standard-room',
    name: 'Standard Room',
    category: 'Rooms',
    shortDescription:
      'A clean, peaceful guest room in our dedicated Room Block offering comfort, privacy, and essential modern conveniences.',
    fullDescription:
      'Thoughtfully arranged for solo travellers, event guests, and overnight business visitors, our Standard Room combines restful bedding, steady cooling, reliable Wi-Fi, and quiet compound serenity along Apete Akufo Road.',
    samplePrice: 35000,
    priceNote: 'Sample Rate (Editable)',
    bedConfig: '1 Queen Bed',
    capacity: { adults: 2, children: 1 },
    sizeSqm: 28,
    view: 'Compound & Courtyard View',
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioning',
      'En-Suite Bathroom',
      'Smart Flat-Screen TV',
      '24/7 Room Service',
      'Secure Compound Access',
    ],
    image: IMAGES.luxuryBedroom,
    gallery: [IMAGES.luxuryBedroom, IMAGES.executiveSuite, IMAGES.flyer],
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Rooms',
    shortDescription:
      'Spacious, refined accommodation with generous seating, warm finishes, and effortless comfort for weekend or business stays.',
    fullDescription:
      'Our Deluxe Room offers additional floor space, a comfortable reading armchair, crisp linens, and attentive housekeeping. Ideal for couples attending celebrations at our Event Hall or professionals working nearby.',
    samplePrice: 50000,
    priceNote: 'Sample Rate (Editable)',
    bedConfig: '1 King Bed',
    capacity: { adults: 2, children: 1 },
    sizeSqm: 36,
    view: 'Main Courtyard View',
    amenities: [
      'King-Size Bedding',
      'Seating Corner & Desk',
      'Free High-Speed Wi-Fi',
      'Air Conditioning',
      'Restaurant Room Service',
      'Ample On-Site Parking',
    ],
    image: IMAGES.executiveSuite,
    gallery: [IMAGES.executiveSuite, IMAGES.luxuryBedroom, IMAGES.fineDining],
  },
  {
    id: 'executive-room',
    name: 'Executive Room',
    category: 'Suites',
    shortDescription:
      'Designed for executives and VIP guests seeking extra lounge comfort, dedicated workspace, and priority hospitality service.',
    fullDescription:
      'Tailored for extended visits and executive travel in Nigeria, the Executive Room provides a serene sleeping space paired with a refined sitting area, reliable Wi-Fi connectivity, and seamless access to our Restaurant & Bar.',
    samplePrice: 70000,
    priceNote: 'Sample Rate (Editable)',
    bedConfig: '1 King Bed + Lounge Seating',
    capacity: { adults: 2, children: 2 },
    sizeSqm: 46,
    view: 'Quiet Wing Outlook',
    amenities: [
      'Separate Lounge Corner',
      'Executive Work Desk',
      'Priority Front Desk Care',
      'Free High-Speed Wi-Fi',
      'Complimentary Bottled Water',
      'Evening Turndown Care',
    ],
    image: IMAGES.luxuryBedroom,
    gallery: [IMAGES.luxuryBedroom, IMAGES.executiveSuite, IMAGES.flyer],
  },
  {
    id: 'luxury-suite',
    name: 'Luxury Suite',
    category: 'Suites',
    shortDescription:
      'An expansive separate-lounge suite ideal for wedding hosts, celebrants, and families seeking class and convenience.',
    fullDescription:
      'Step into elevated residential comfort in our Luxury Suite. Featuring a distinct living area for welcoming guests before an event, plush bedding, and calm ambient lighting, it delivers genuine comfort, class, and convenience.',
    samplePrice: 95000,
    priceNote: 'Sample Rate (Editable)',
    bedConfig: '1 King Bed + Separate Living Area',
    capacity: { adults: 3, children: 2 },
    sizeSqm: 64,
    view: 'Private Wing Outlook',
    amenities: [
      'Separate Living & Reception Area',
      'Bridal / Event Preparation Friendly',
      'En-Suite Bath & Vanity',
      '24/7 In-Room Dining',
      'Free High-Speed Wi-Fi',
      'Dedicated Guest Parking',
    ],
    image: IMAGES.executiveSuite,
    gallery: [IMAGES.executiveSuite, IMAGES.luxuryBedroom, IMAGES.fineDining],
  },
  {
    id: 'presidential-suite',
    name: 'Presidential Suite',
    category: 'Signature',
    shortDescription:
      'Our premier suite tailored for distinguished guests, newlyweds, and private hosts requiring maximum space and prestige.',
    fullDescription:
      'Created for milestone celebrations and distinguished stays at Aritees Global Concept Hotel & Event Center, the Presidential Suite offers expansive quarters, an inviting private parlour, and seamless concierge coordination with our event and dining teams.',
    samplePrice: 140000,
    priceNote: 'Sample Rate (Editable)',
    bedConfig: '1 Grand King Bed + Private Parlour',
    capacity: { adults: 4, children: 2 },
    sizeSqm: 92,
    view: 'Executive Frontage View',
    amenities: [
      'Spacious Private Parlour',
      'Dedicated Concierge Support',
      'Dining Table & Refreshment Bar',
      'Luxury Bedding & Bath Suite',
      'Priority Event Hall Coordination',
      'Ample Reserved Parking',
    ],
    image: IMAGES.executiveSuite,
    gallery: [IMAGES.executiveSuite, IMAGES.luxuryBedroom, IMAGES.fineDining, IMAGES.flyer],
  },
];

export const FACILITIES = [
  {
    id: 'comfortable-rooms',
    title: 'Comfortable Rooms',
    tag: 'Verified Property Feature',
    description:
      'Well-appointed rooms housed in our dedicated Room Block, offering peaceful rest, air conditioning, and warm hospitality.',
    hours: '24/7 Check-In & Reception',
    iconName: 'BedDouble',
    image: IMAGES.luxuryBedroom,
  },
  {
    id: 'event-center-hall',
    title: 'Event Center & Hall',
    tag: 'Verified Property Feature',
    description:
      'Spacious, covered Event Hall and expansive compound crafted for weddings, receptions, corporate seminars, birthdays, and social celebrations.',
    hours: 'Available by Reservation',
    iconName: 'Building2',
    image: IMAGES.flyer,
  },
  {
    id: 'restaurant-bar',
    title: 'Restaurant & Bar',
    tag: 'Verified Property Feature',
    description:
      'On-site dining room and lounge serving freshly prepared Nigerian classics, continental favourites, and chilled drinks.',
    hours: '07:00 AM – 11:00 PM',
    iconName: 'UtensilsCrossed',
    image: IMAGES.fineDining,
  },
  {
    id: 'free-wifi',
    title: 'Free Wi-Fi',
    tag: 'Verified Property Feature',
    description:
      'Complimentary wireless internet connectivity across guest rooms, reception lounges, and event spaces.',
    hours: 'Available 24 Hours',
    iconName: 'Wifi',
    image: IMAGES.executiveSuite,
  },
  {
    id: 'secure-environment',
    title: 'Secure Environment',
    tag: 'Verified Property Feature',
    description:
      'Fully fenced and gated compound with a controlled Main Entrance and attentive security personnel for complete peace of mind.',
    hours: '24/7 Monitored Security',
    iconName: 'ShieldCheck',
    image: IMAGES.flyer,
  },
  {
    id: 'ample-parking',
    title: 'Ample Parking',
    tag: 'Verified Property Feature',
    description:
      'Expansive gated compound providing convenient, spacious parking for both overnight hotel guests and large event attendees.',
    hours: 'Available 24 Hours',
    iconName: 'Car',
    image: IMAGES.flyer,
  },
];

export const SAMPLE_MENU = {
  Breakfast: [
    {
      name: 'Classic Nigerian Breakfast',
      description: 'Fried yam or sweet plantain served with rich garden egg sauce, scrambled eggs, and hot beverage.',
      price: '₦6,500',
    },
    {
      name: 'Continental Morning Plate',
      description: 'Toasted bread, butter, preserves, golden omelette, chicken sausages, and fresh fruit slices.',
      price: '₦7,500',
    },
    {
      name: 'Moi Moi & Pap / Custard',
      description: 'Freshly steamed bean pudding paired with warm silky pap or custard and milk.',
      price: '₦5,000',
    },
    {
      name: 'Freshly Blended Fruit Juice',
      description: 'Chilled pineapple, watermelon, or citrus blend served with fresh mint.',
      price: '₦3,000',
    },
  ],
  Mains: [
    {
      name: 'Smoky Party Jollof & Grilled Chicken',
      description: 'Aromatic Nigerian Jollof rice served with spiced charcoal-grilled chicken, coleslaw, and dodo.',
      price: '₦11,500',
    },
    {
      name: 'Catfish Pepper Soup & Boiled Yam',
      description: 'Hot, flavourful native catfish broth infused with traditional spices alongside tender yam.',
      price: '₦13,000',
    },
    {
      name: 'Ofada Rice & Ayamase Sauce',
      description: 'Local aromatic rice paired with signature green pepper stew, assorted meats, and boiled egg.',
      price: '₦12,500',
    },
    {
      name: 'Grilled Croaker Fish & Chips',
      description: 'Whole seasoned croaker fish grilled to perfection with crispy yam fries and pepper sauce.',
      price: '₦16,500',
    },
  ],
  Drinks: [
    {
      name: 'Chilled Chapman Classic',
      description: 'Signature Nigerian citrus and berry mocktail finished with cucumber and lemon slices.',
      price: '₦3,500',
    },
    {
      name: 'Spiced Hibiscus Zobo Infusion',
      description: 'House-brewed chilled zobo infused with pineapple peel, cloves, and fresh ginger.',
      price: '₦2,500',
    },
    {
      name: 'Reserve Wines & Spirits (Glass / Bottle)',
      description: 'Curated bar selection of chilled wines, lagers, stouts, and premium spirits.',
      price: 'From ₦4,000',
    },
    {
      name: 'Bottled Water & Soft Drinks',
      description: 'Chilled table water, malt drinks, and assorted sparkling beverages.',
      price: '₦1,500',
    },
  ],
};

export const GALLERY_ITEMS = [
  {
    id: 'gal-flyer',
    title: 'Aritees Global Concept — Exterior, Entrance, Event Hall, Compound & Room Block',
    category: 'Property Overview',
    image: IMAGES.flyer,
    caption:
      'Official property showcase highlighting our Main Exterior, Main Entrance, spacious Event Hall, Compound, and Room Block along Apete Akufo Road.',
  },
  {
    id: 'gal-room-1',
    title: 'Comfortable Guest Room Interior',
    category: 'Rooms',
    image: IMAGES.luxuryBedroom,
    caption: 'Calm, welcoming guest suite dressed in crisp linens and warm accents.',
  },
  {
    id: 'gal-room-2',
    title: 'Executive Suite Lounge & Bedroom',
    category: 'Rooms',
    image: IMAGES.executiveSuite,
    caption: 'Generous living and sleeping space designed for comfort, class, and convenience.',
  },
  {
    id: 'gal-dining',
    title: 'Restaurant & Bar Experience',
    category: 'Restaurant',
    image: IMAGES.fineDining,
    caption: 'Warm evening dining room and bar service for guests and event visitors.',
  },
  {
    id: 'gal-hospitality',
    title: 'Guest Lounge & Refreshments',
    category: 'Experiences',
    image: IMAGES.guestsLounge,
    caption: 'Relaxed social gatherings with friends, family, and colleagues.',
  },
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    quote:
      'We hosted our family celebration at the Event Hall and booked several rooms for out-of-town relatives. The compound parking was spacious and the environment felt very secure.',
    author: 'Mrs. Folake Ogunleye',
    role: 'Event Host · Sample Guest Review',
    stayType: 'Event Center & Rooms',
  },
  {
    id: 'test-2',
    quote:
      'Quiet rooms, dependable Wi-Fi, and warm reception staff. Finding a clean and well-organized hotel along Apete Akufo Road made my work trip stress-free.',
    author: 'Engr. Tunde Adebayo',
    role: 'Business Traveller · Sample Guest Review',
    stayType: 'Executive Room',
  },
  {
    id: 'test-3',
    quote:
      'Comfort, class, and convenience truly describe the experience. The Restaurant & Bar served delicious hot meals and check-in was smooth.',
    author: 'Chinedu & Blessing Nwosu',
    role: 'Weekend Guests · Sample Guest Review',
    stayType: 'Deluxe Room',
  },
];

export const BLOG_POSTS = [
  {
    id: 'perfect-venue-for-every-occasion',
    title: 'Planning Weddings & Celebrations at Aritees Event Center',
    category: 'Events & Venues',
    date: 'November 12, 2026',
    readTime: '4 min read',
    author: 'Aritees Events Desk',
    image: IMAGES.flyer,
    excerpt:
      'How an expansive Event Hall, ample gated parking, and adjacent guest rooms simplify hosting memorable occasions in Orisun Area.',
    content: [
      'Hosting a memorable celebration—whether a traditional wedding, reception, anniversary, or corporate seminar—starts with choosing a venue that removes logistical stress for both hosts and guests.',
      'At Aritees Global Concept Hotel & Event Center along Apete Akufo Road, our spacious covered Event Hall pairs seamlessly with an expansive compound offering ample parking and controlled gated entry.',
      'Even better, family members and travelling guests can step straight from the reception into our dedicated Room Block, enjoying restful air-conditioned rooms, free Wi-Fi, and warm dining from our Restaurant & Bar.',
      'Speak with our team on 08033333736 or 08054585809 to inspect the hall and reserve your upcoming date.',
    ],
  },
  {
    id: 'comfort-class-convenience-hospitality',
    title: 'Comfort, Class & Convenience: Our Approach to Nigerian Hospitality',
    category: 'Hospitality',
    date: 'October 28, 2026',
    readTime: '3 min read',
    author: 'Aritees Management',
    image: IMAGES.luxuryBedroom,
    excerpt:
      'Why peaceful surroundings, reliable security, and attentive staff remain the foundation of every memorable hotel stay.',
    content: [
      'Great hospitality is built on essentials done consistently well: spotless rooms, peaceful rest, safe surroundings, and welcoming people.',
      'Located at Adaba Along Apete Akufo Road in Orisun Area, Aritees Global Concept was designed around three guiding pillars—Comfort, Class, and Convenience.',
      'From the moment you drive through our main entrance into the compound, our priority is making every guest feel at home whether staying one night or hosting a milestone gathering.',
    ],
  },
  {
    id: 'dining-and-refreshments-at-aritees',
    title: 'From Morning Classics to Evening Grills at Our Restaurant & Bar',
    category: 'Culinary',
    date: 'October 10, 2026',
    readTime: '4 min read',
    author: 'Kitchen & Bar Team',
    image: IMAGES.fineDining,
    excerpt:
      'A closer look at the comforting Nigerian dishes and chilled bar refreshments prepared daily for overnight guests and visitors.',
    content: [
      'Nothing completes a restful stay like freshly cooked meals served warm and on time. Our Restaurant & Bar brings together beloved Nigerian dishes and approachable continental plates.',
      'Whether you crave smoky Jollof rice, hot native pepper soup, or chilled Chapman after a busy day, our dining space offers relaxed comfort for solo diners and groups alike.',
    ],
  },
];

export function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}
