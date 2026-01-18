import { Tour } from '../types';

const optimizeUrl = (url: string, width: number = 800) => {
  if (url.includes('cloudinary.com')) {
    return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
};

export const MOCK_TOURS: Tour[] = [
  {
    id: 'ghandruk-pokhara-tour',
    title: 'Ghandruk and Pokhara Tour (4 Days)',
    duration: '4 Days',
    location: 'Annapurna Region & Pokhara',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766654087/ghpo_etaqex.jpg', 1200),
    description: "Offers a scenic cultural escape to the charming Gurung village of Ghandruk (2,010m) in the Annapurna Conservation Area. This 4-day trip includes immersive Pokhara sightseeing, a jeep ride to Ghandruk, and deep exploration of local traditions, including the historic Gurung Museum.",
    highlights: [
      'Panoramic views of Annapurna and Dhaulagiri ranges',
      'Authentic Gurung culture with historic museum visit',
      'Pokhara sightseeing: Davis Fall, Gupteshwor Cave, and Lakeside boating',
      'Organic Nepali meals (Dal Bhat) and local cultural performances',
      'Peaceful Himalayan cultural experience near Pokhara'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Kathmandu to Pokhara Drive & Sightseeing. Scenic 6-7 hour drive to Pokhara with hotel check-in. Afternoon visit to Davis Fall, Gupteshwor Cave, and evening boating at Phewa Lake.' },
      { day: 'Day 2', activity: 'Pokhara to Ghandruk. 4-hour jeep ride to Ghandruk with short hike. Lodge check-in, lunch, and village exploration.' },
      { day: 'Day 3', activity: 'Ghandruk to Pokhara. Morning hike followed by return to Pokhara. Visit Mountain Museum and free evening for lakeside exploration.' },
      { day: 'Day 4', activity: 'Pokhara to Kathmandu. Breakfast and return drive to Kathmandu, concluding your Ghandruk tour.' }
    ],
    locationDetails: [
      { name: 'Ghandruk Highlights', description: 'Gurung Museum, traditional stone houses, terrace farms, mountain viewpoints.' },
      { name: 'Pokhara Highlights', description: 'Davis Fall, Gupteshwor Cave, Phewa Lake boating, Mountain Museum.' }
    ],
    note: "The ideal seasons are Autumn (Sept-Nov) for clear views and Spring (March-May) for rhododendron blooms."
  },
  {
    id: 'manthali-tour-kathmandu',
    title: 'Manthali Tour From Kathmandu',
    duration: '1 Day / Overnight',
    location: 'Ramechhap, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766654581/manthali_er9uky.jpg', 1200),
    description: "A scenic 130 km drive from Kathmandu to Manthali, the gateway to Lukla and the Everest region. This route is essential for trekkers seeking reliable flight connections.",
    highlights: [
      'Scenic drive along the Araniko Highway',
      'Reliable alternative for Lukla flight connections',
      'Visit historic Panauti and the vibrant Ramechhap Bazaar',
      'Picturesque views of the Sun Koshi River',
      'Explore Newari culture and medieval architecture'
    ],
    itinerary: [
      { day: 'Morning', activity: 'Early morning pickup from Kathmandu. Drive through Bhaktapur and Dhulikhel.' },
      { day: 'Mid-day', activity: 'Scenic stops at Dolalghat and Panauti. Lunch along the Sun Koshi River.' },
      { day: 'Afternoon', activity: 'Arrival at Manthali. Transfer for flight or overnight stay.' }
    ],
    locationDetails: [
      { name: 'Manthali Airport', description: 'Strategic departure point for Lukla flights.' },
      { name: 'Dolalghat', description: 'Famous riverside spot at the confluence of the Indravati and Sun Koshi rivers.' }
    ],
    note: "Perfect for Everest flight connections!"
  },
  {
    id: 'dhulikhel-tour-1n2d',
    title: 'Dhulikhel and Namobuddha Tour',
    duration: '2 Days',
    location: 'Dhulikhel, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766655430/namobuddha_mov7xh.jpg', 1200),
    description: "Dhulikhel (1550m) is one of Nepal's most picturesque hilltops, offering panoramic views of Everest, Ganesh Himal, and Langtang.",
    highlights: [
      'Mesmerizing views of Everest, Ganesh Himal, and Langtang',
      'Stunning Himalayan sunrise and sunset from the viewpoint',
      'World\'s highest Shiva statue (144 ft) at Sanga',
      'Ancient Newari architecture and culture',
      'Spiritual visit to the sacred Namobuddha Stupa'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive KTM to Dhulikhel via Bhaktapur Durbar Square and Sanga (Lord Shiva Statue).' },
      { day: 'Day 2', activity: 'Sunrise viewing from Dhulikhel viewpoint. Sightseeing at Namobuddha and return to Kathmandu.' }
    ],
    locationDetails: [
      { name: 'Sanga', description: 'The tallest statue of Lord Shiva in the world, standing at 144 feet.' },
      { name: 'Namobuddha', description: 'A sacred Buddhist site where Lord Buddha fed his flesh to a hungry tigress.' }
    ]
  },
  {
    id: 'muktinath-jeep-tour-4-days',
    title: 'Muktinath Jeep Tour (3 Night 4 Days)',
    duration: '4 Days',
    location: 'Mustang, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503744/muktinath_e9txvl.jpg', 1200),
    description: "Muktinath temple, at an elevation of 3,800 m is a sacred Hindu and Buddhist pilgrimage site in the Mustang district.",
    highlights: [
      'Sacred Muktinath temple at 3,800 m',
      'Lord Vishnu temple, 108 water springs, perennial burning flame',
      'Beautiful mountainous landscapes',
      'Kaligandaki River and holy Shaligram fossils',
      'Splendid views of Snowy peaks'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive from Kathmandu to Tatopani (1190 m) - 12 to 13 hours.' },
      { day: 'Day 2', activity: 'Drive to Muktinath (3800 m) - 4 hours. Visit temple, Jwala Mai, and 108 springs.' },
      { day: 'Day 3', activity: 'Drive from Muktinath to Tatopani (1190 m) - 4 hours.' },
      { day: 'Day 4', activity: 'Return to Kathmandu (1400 m) - 12 to 13 hours.' }
    ],
    locationDetails: [
      { name: 'Muktinath Temple', description: 'Sacred pilgrimage site nestled amidst the Annapurna range.' },
      { name: 'Tatopani', description: 'Famous for its natural hot springs.' }
    ]
  },
  {
    id: 'sukute-beach-tour',
    title: 'Sukute Beach Tour From Kathmandu',
    duration: '1-2 Days',
    location: 'Sindhupalchok, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503438/Sukute-Beach_xuwf4g.jpg', 1200),
    description: "Enjoy rafting, hikes, or simply relaxing by the Tama Koshi River at Sukute Beach.",
    highlights: [
      'Tama Koshi River serene beauty',
      'Exciting activities like rafting and hikes',
      'Nearest beach destination from Kathmandu',
      'Hassle-free transport'
    ],
    itinerary: [
      { day: 'Morning', activity: 'Pickup from Kathmandu and drive to Sukute Beach.' },
      { day: 'Daytime', activity: 'Enjoy rafting, swimming, or trekking along the riverbank.' },
      { day: 'Evening', activity: 'Return to Kathmandu or overnight stay.' }
    ],
    locationDetails: [{ name: 'Sukute Beach', description: 'Popular beach destination near Kathmandu for weekend fun.' }]
  },
  {
    id: 'bhaktapur-nagarkot-6hr',
    title: 'Bhaktapur and Nagarkot Sightseeing (6 hrs)',
    duration: '6 Hours',
    location: 'Bhaktapur & Nagarkot',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502393/bhna_yyxomg.jpg', 1200),
    description: "Explore the cultural heritage of Bhaktapur and the breathtaking Himalayan views of Nagarkot.",
    highlights: [
      'Nyatapola Temple & 55-Window Palace',
      'Bhaktapur cultural heritage exploration',
      'Nagarkot Himalayan sunrise and sunset',
      'Dattatreya Square attractions'
    ],
    itinerary: [
      { day: 'Stop 1', activity: 'Visit Bhaktapur Durbar Square and Nyatapola Temple.' },
      { day: 'Stop 2', activity: 'Drive to Nagarkot for panoramic mountain vistas.' }
    ],
    locationDetails: [{ name: 'Bhaktapur', description: 'Famous for its preservation of medieval art and architecture.' }]
  },
  {
    id: 'shivapuri-hike-drop-pickup',
    title: 'Shivapuri Hike drop and pickup',
    duration: 'Day Tour',
    location: 'Shivapuri National Park',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    description: "Hike through lush forests in the Shivapuri National Park, reaching the sacred Bagdwar.",
    highlights: [
      'Lush green forests and sacred Bagdwar',
      'Stunning mountain range views',
      'Spiritual Haven starting from Budhanilkantha',
      'Highest point Shivapuri Peak'
    ],
    itinerary: [
      { day: 'Morning', activity: 'Pickup from Kathmandu and drive to Budhanilkantha.' },
      { day: 'Daytime', activity: 'Start 6-7 hour hike. Enjoy lunch in nature.' },
      { day: 'Evening', activity: 'Return to base for pickup and transfer back to hotel.' }
    ],
    locationDetails: [{ name: 'Shivapuri Peak', description: 'The highest point offering views of the Kathmandu valley.' }]
  },
  {
    id: 'dakshinkali-pharping-kirtipur-4hr',
    title: 'Dakshinkali, Pharping and Kirtipur sightseeing tour (4 hr)',
    duration: '4 Hours',
    location: 'South Kathmandu',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/daphki_gpq66g.jpg', 1200),
    description: "Immerse yourself in serenity and historical charm at Dakshinkali and Pharping.",
    highlights: [
      'Scenic and short drive to Dakshinkali',
      'Sacred temple in a serene wooded landscape',
      'Breathtaking hillside views in Pharping',
      'Historical charm of Kirtipur'
    ],
    itinerary: [
      { day: 'Stop 1', activity: 'Visit Dakshinkali Temple.' },
      { day: 'Stop 2', activity: 'Explore Pharping Asur Cave and monasteries.' },
      { day: 'Stop 3', activity: 'Visit Kirtipur ancient temples.' }
    ],
    locationDetails: [{ name: 'Pharping', description: 'Famous for the Asur Cave and its spiritual significance.' }]
  },
  {
    id: 'patan-doleshwor-4hr',
    title: 'Patan and Doleshwor Sightseeing (4hr)',
    duration: '4 Hours',
    location: 'Patan & Bhaktapur',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766655768/doleshwor_cxhpin.jpg', 1200),
    description: "Discover Patan's regal palaces and find spiritual solace at the revered Doleshwor Mahadeva Temple.",
    highlights: [
      'Patan Durbar Square regal palaces',
      'Krishna Temple stone carvings',
      'Doleshwor Mahadev (Head of Kedarnath)',
      'Spiritual tranquility'
    ],
    itinerary: [
      { day: 'Stop 1', activity: 'Patan Sightseeing. Explore Durbar Sq and Golden Temple.' },
      { day: 'Stop 2', activity: 'Drive to Doleshwor Mahadev Temple for worship.' }
    ],
    locationDetails: [{ name: 'Patan Durbar Square', description: 'UNESCO site known for Newari architecture.' }]
  },
  {
    id: 'halesi-mahadev-khotang-3d',
    title: 'Halesi Mahadev Khotang (3 Days)',
    duration: '3 Days',
    location: 'Eastern Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504243/halesi_k6ev4f.jpg', 1200),
    description: "Haleshi Mahadev in Khotang is a profound spiritual trip featuring captivating caves.",
    highlights: [
      'Mystical Halesi-Maratika Cave',
      'Eastern Nepal stunning hill vistas',
      'Spiritual immersion in Khotang region',
      'Scenic drive journey'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive Kathmandu to Halesi Khotang.' },
      { day: 'Day 2', activity: 'Explore Halesi Mahadev Temple and sacred cave.' },
      { day: 'Day 3', activity: 'Return to Kathmandu reflecting on spiritual wonders.' }
    ],
    locationDetails: [{ name: 'Halesi Cave', description: 'A mystical cave believed to be associated with Lord Shiva.' }]
  },
  {
    id: 'ktm-nagarkot-pokhara-5d',
    title: 'Kathmandu Nagarkot Pokhara Tour (5 Days)',
    duration: '5 Days',
    location: 'Central Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/kanapo_xqhnuw.jpg', 1200),
    description: "The Golden Triangle of Nepal. Experience culture in Kathmandu and mountain views in Pokhara.",
    highlights: [
      'UNESCO Heritage sites of Kathmandu',
      'Nagarkot Himalayan sunrise',
      'Scenic drive to Pokhara (Phewa Lake)',
      'Sarangkot breathtaking sunrise viewpoint'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Kathmandu Sightseeing and drive to Nagarkot.' },
      { day: 'Day 2', activity: 'Nagarkot Sunrise exploration.' },
      { day: 'Day 3', activity: 'Drive Nagarkot to Pokhara. Evening at Phewa Lake.' },
      { day: 'Day 4', activity: 'Pokhara Sightseeing and Sarangkot viewpoint.' },
      { day: 'Day 5', activity: 'Final Departure via International Airport.' }
    ],
    locationDetails: [{ name: 'Sarangkot', description: 'Vantage point for views of Annapurna and Machhapuchhre.' }]
  },
  {
    id: 'narsima-dham-2d',
    title: 'Kathmandu to Narsima Dham (2 Days)',
    duration: '2 Days',
    location: 'Dhading, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766655643/narshim_xkcybz.jpg', 1200),
    description: "Visit the peaceful Hindu temple dedicated to God Narsima in Salyantaar Dhading.",
    highlights: [
      'Sacred Narsima Dham temple',
      'Beautiful art and design of the temple',
      'Scenic drive through Dhading hills',
      'Peaceful river confluence setting'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'KTM to Salyantaar. Visit the God Narsima temple.' },
      { day: 'Day 2', activity: 'Worship and return to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Salyantaar', description: 'A calm plateau between the Netrawati and Budi Gandaki rivers.' }]
  },
  {
    id: 'kalinchok-tour-3d',
    title: 'Kathmandu to Kalinchok Tour (3 Days)',
    duration: '3 Days',
    location: 'Dolakha, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504099/kalinchowk_upxadz.jpg', 1200),
    description: "Discover the snow-covered peak of Kalinchok and marvel at Gauri Shankar.",
    highlights: [
      'Magic of snow-covered Kalinchok',
      'Views of Gauri Shankar and Langtang ranges',
      'Summit temple of Goddess Kali',
      'Scenic countryside drive'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'KTM to Kalinchok (150 km).' },
      { day: 'Day 2', activity: 'Kalinchok exploration and temple visit.' },
      { day: 'Day 3', activity: 'Return to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Kalinchok Bhagwati', description: 'The summit temple offering 360-degree mountain views.' }]
  },
  {
    id: 'ktm-chitwan-tour-7d',
    title: 'Kathmandu Chitwan Tour (7 Days)',
    duration: '7 Days',
    location: 'Heritage & Jungle',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504165/chitwan_vjv7rk.jpg', 1200),
    description: "Combine the cultural heritage of Kathmandu with the wildlife of Chitwan National Park.",
    highlights: [
      'Ancient Kingdoms of KTM, Bhaktapur, Patan',
      'Jungle safari in Chitwan National Park',
      'See one-horned rhinos & Bengal tigers',
      'Canoe trip on Rapti river'
    ],
    itinerary: [
      { day: 'Day 1-3', activity: 'Kathmandu, Bhaktapur and Patan heritage sites.' },
      { day: 'Day 4', activity: 'Drive to Chitwan.' },
      { day: 'Day 5', activity: 'Jungle Safari and Tharu Cultural show.' },
      { day: 'Day 6', activity: 'Return journey to Kathmandu.' },
      { day: 'Day 7', activity: 'Final shopping and departure.' }
    ],
    locationDetails: [{ name: 'Chitwan', description: 'Home to rare wildlife and lush jungle.' }]
  },
  {
    id: 'grand-nepal-tour-11d',
    title: 'Kathmandu, Pokhara, Lumbini, Tansen, Chitwan & Nagarkot Tour (11 Days)',
    duration: '11 Days',
    location: 'Across Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502395/kpltcn_pcimgs.jpg', 1200),
    description: "The ultimate cross-country odyssey covering the major tourist hubs of Nepal.",
    highlights: [
      'Visit all world heritage sites',
      'Lumbini - Birthplace of Buddha',
      'Safari in Chitwan',
      'Palpa Rani Mahal and Tansen history',
      'Panoramic Himalayas in Sarangkot'
    ],
    itinerary: [
      { day: 'Day 1-2', activity: 'Kathmandu sightseeing.' },
      { day: 'Day 3', activity: 'Drive to Chitwan.' },
      { day: 'Day 4', activity: 'Drive to Lumbini.' },
      { day: 'Day 5', activity: 'Visit Palpa and Tansen.' },
      { day: 'Day 6-7', activity: 'Pokhara sightseeing and Sarangkot.' },
      { day: 'Day 8-10', activity: 'Bandipur and Nagarkot.' },
      { day: 'Day 11', activity: 'Final departure.' }
    ],
    locationDetails: [{ name: 'Lumbini', description: 'The sacred birthplace of Lord Buddha.' }]
  },
  {
    id: 'ktm-nagarkot-tour-5d',
    title: 'Kathmandu Nagarkot Tour (5 Days)',
    duration: '5 Days',
    location: 'Heritage & Hilltop',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504035/Nagarkot-1_y88xx0.jpg', 1200),
    description: "See the medieval cities of the Kathmandu Valley and the Everest vistas in Nagarkot.",
    highlights: [
      'Three medieval cities: KTM, Patan, Bhaktapur',
      'Nagarkot sunrise vistas of Everest',
      '2,000 years old Swayambhunath',
      'UNESCO Heritage sites'
    ],
    itinerary: [
      { day: 'Day 1-2', activity: 'Visit Swayambhu, Patan and Kathmandu city.' },
      { day: 'Day 3', activity: 'Nagarkot Sunrise and Bhaktapur exploration.' },
      { day: 'Day 4', activity: 'Pashupati and Boudha.' },
      { day: 'Day 5', activity: 'Departure.' }
    ],
    locationDetails: [{ name: 'Nagarkot', description: 'Hill station famous for its Himalayan panoramas.' }]
  },
  {
    id: 'ktm-bandipur-pokhara-7d',
    title: 'Kathmandu Bandipur Pokhara Tour (7 Days)',
    duration: '7 Days',
    location: 'Scenic Central',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/kabapo_uif6ci.jpg', 1200),
    description: "Explore the lake city of Pokhara and the traditional Newari village of Bandipur.",
    highlights: [
      'Pokhara at the lap of Annapurna',
      'Bandipur Newari architecture',
      'World Peace Stupa and Phewa Lake',
      'Kathmandu Buddhist culture'
    ],
    itinerary: [
      { day: 'Day 1-2', activity: 'Kathmandu valley exploration.' },
      { day: 'Day 3', activity: 'Drive to Bandipur.' },
      { day: 'Day 4-6', activity: 'Pokhara sightseeing and relaxation.' },
      { day: 'Day 7', activity: 'Return to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Bandipur', description: 'A hilltop settlement with preserved traditional architecture.' }]
  },
  {
    id: 'manakamana-darshan-day-tour',
    title: 'Manakamana Darshan Day Tour',
    duration: 'Day Tour',
    location: 'Gorkha, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503892/manakamana_eihls8.jpg', 1200),
    description: 'Manakamana is a popular Hindu pilgrimage site believed to fulfill the wishes of its devotees.',
    highlights: ['Exciting Cable Car ride', 'Views of Mt. Manaslu', 'Traditional Pagoda-style temple'],
    itinerary: [
      { day: 'Morning', activity: 'Drive to Kurintar. Cable car ride to the shrine.' },
      { day: 'Mid-day', activity: 'Worship and return to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Kurintar', description: 'The base station for the Manakamana cable car.' }]
  },
  {
    id: 'sankhu-nagarkot-changu-narayan-tour',
    title: 'Sankhu Nagarkot Changu Narayan Day Tour',
    duration: 'Day Tour',
    location: 'Nagarkot & Bhaktapur',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502395/sanach_iqtqqf.jpg', 1200),
    description: 'Visit ancient Sankhu, Nagarkot for mountain views, and the oldest temple in Nepal.',
    highlights: ['Ancient historical Sankhu town', 'Nagarkot sunrise vistas', 'Oldest Changu Narayan temple'],
    itinerary: [{ day: 'Day Tour', activity: 'KTM to Sankhu, then Nagarkot, final stop Changu Narayan.' }],
    locationDetails: [{ name: 'Changu Narayan', description: 'The oldest Hindu temple in the Kathmandu valley.' }]
  },
  {
    id: 'dakshinkali-pharping-kirtipur-full',
    title: 'Dakshinkali Pharping Kirtipur Day Tour (Full Day)',
    duration: 'Full Day',
    location: 'South Kathmandu',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/daphki_gpq66g.jpg', 1200),
    description: 'A deep dive into the spiritual southwest. Explore sacred shrines and ancient cities.',
    highlights: ['Dakshinkali sacred shrine', 'Pharping monasteries', 'Kirtipur hilltop vistas'],
    itinerary: [{ day: 'Full Day', activity: 'Morning Dakshinkali. Afternoon Pharping & Kirtipur.' }],
    locationDetails: [{ name: 'Dakshinkali', description: 'Sacred temple dedicated to the goddess Kali.' }]
  },
  {
    id: 'sanga-bhaktapur-patan-tour',
    title: 'Sanga, Bhaktapur and Patan Sightseeing Tour',
    duration: 'Day Tour',
    location: 'Valley Exploration',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/sabhpa_nynqdu.jpg', 1200),
    description: 'See the world’s second tallest Shiva statue and the historic squares of the valley.',
    highlights: ['Sanga Mahadev Statue (143ft)', 'Bhaktapur Newari art', 'Patan museum and squares'],
    itinerary: [{ day: 'Day Tour', activity: 'Sanga first, then Bhaktapur and Patan squares.' }],
    locationDetails: [{ name: 'Sanga Mahadev', description: 'Home to the massive 143-foot Shiva statue.' }]
  },
  {
    id: 'chandragiri-swayambhu-ktm-tour',
    title: 'Chandragiri Swayambhunath Kathmandu Durbar Square Tour',
    duration: 'Day Tour',
    location: 'Kathmandu Valley',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502393/csd_vckxlw.jpg', 1200),
    description: 'Hilltop views via cable car followed by heritage at the Monkey Temple and city center.',
    highlights: ['Chandragiri Cable Car', 'Monkey Temple panoramas', 'Historic Durbar Square'],
    itinerary: [{ day: 'Day Tour', activity: 'Morning Chandragiri. Afternoon Swayambhu & KTM center.' }],
    locationDetails: [{ name: 'Chandragiri', description: 'Cable car destination offering views of the entire valley.' }]
  },
  {
    id: 'boudhanath-pashupati-doleshwor-tour',
    title: 'Boudhanath Pashupatinath Doleshwor Mahadev Tour',
    duration: 'Day Tour',
    location: 'Religious Circuit',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766501698/1_gu6hvs.jpg', 1200),
    description: 'Visit major destinations of Kathmandu & Bhaktapur city. Recommended for all spiritual seekers.',
    highlights: ['Largest Stupa in Nepal', 'Lord Shiva’s Sacred Pashupati', 'Kedarnath head connection'],
    itinerary: [
      { day: 'Morning', activity: 'Visit Boudhanath Stupa and Pashupatinath.' },
      { day: 'Afternoon', activity: 'Doleshwor Mahadev worship.' }
    ],
    locationDetails: [{ name: 'Boudhanath', description: 'The center of Tibetan Buddhism in Nepal.' }]
  },
  {
    id: 'muktinath-jeep-tour-5-days',
    title: 'Muktinath Jeep Tour (4 Night 5 days)',
    duration: '5 Days',
    location: 'Mustang, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503744/muktinath_e9txvl.jpg', 1200),
    description: "A relaxed 5-day version of the Muktinath pilgrimage including a stop in Pokhara.",
    highlights: [
      'Highest-situated Muktinath temple',
      'Lord Vishnu temple and 108 springs',
      'Scenic drives through Mustang',
      'Views of Annapurna and Dhaulagiri'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive from Kathmandu to Pokhara.' },
      { day: 'Day 2', activity: 'Drive from Pokhara to Jomsom.' },
      { day: 'Day 3', activity: 'Drive Jomsom to Muktinath and return to Tatopani.' },
      { day: 'Day 4', activity: 'Drive Tatopani back to Pokhara.' },
      { day: 'Day 5', activity: 'Return journey to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Jomsom', description: 'Gateway to the spiritual lands of Upper Mustang.' }]
  }
];