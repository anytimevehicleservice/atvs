
import { Vehicle, VehicleCategory, Tour } from './types';

// Cloudinary transformation helper
const optimizeUrl = (url: string, width: number = 800) => {
  if (url.includes('cloudinary.com')) {
    // Insert f_auto,q_auto and width parameters into the URL
    return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
};

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'car',
    model: 'Car',
    category: VehicleCategory.CAR,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/e_trim/v1766479269/1_jum4f5.png', 600),
    subCategories: ['Sedan', 'Hatchback', 'SUV']
  },
  {
    id: 'van',
    model: 'Van',
    category: VehicleCategory.VAN,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/e_trim/v1766480171/srm_rrz73y.png', 600),
    subCategories: ['4 Seater', '7 Seater', '11 Seater']
  },
  {
    id: 'hiace',
    model: 'Hiace',
    category: VehicleCategory.VAN,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/e_trim/v1766480411/hiace_eemeeq.png', 600),
    subCategories: ['Nissan', 'Toyota', 'EV']
  },
  {
    id: 'jeep',
    model: 'Jeep',
    category: VehicleCategory.JEEP,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/e_trim/v1766480730/jeep_qarppv.png', 600),
    subCategories: ['Scorpio', 'Toyota', 'Isuzu', 'Ford', 'Nissan']
  },
  {
    id: 'coaster',
    model: 'Coaster',
    category: VehicleCategory.BUS,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/e_trim/v1766480671/coaster_jrtgv7.png', 600),
    subCategories: ['18 Seater', '20 Seater', '22 Seater']
  },
  {
    id: 'sutlej',
    model: 'Sutlej',
    category: VehicleCategory.BUS,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/e_trim/v1766481353/sutlej_yguf6l.png', 600),
    subCategories: ['35 Seater']
  }
];

export const MOCK_TOURS: Tour[] = [
  {
    id: 'ghandruk-pokhara-tour',
    title: 'Ghandruk and Pokhara Tour (4 Days)',
    duration: '4 Days',
    location: 'Annapurna Region & Pokhara',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766654087/ghpo_etaqex.jpg', 1200),
    description: "Offers a scenic cultural escape to the charming Gurung village of Ghandruk (2,010m) in the Annapurna Conservation Area. This 4-day trip includes immersive Pokhara sightseeing, a jeep ride to Ghandruk, and deep exploration of local traditions, including the historic Gurung Museum. Guests enjoy stunning views of Annapurna I, Dhaulagiri, and Machhapuchhre along with organic Nepali meals and cultural performances.",
    highlights: [
      'Panoramic views of Annapurna and Dhaulagiri ranges',
      'Authentic Gurung culture with historic museum visit',
      'Pokhara sightseeing: Davis Fall, Gupteshwor Cave, and Lakeside boating',
      'Organic Nepali meals (Dal Bhat) and local cultural performances',
      'Peaceful Himalayan cultural experience near Pokhara'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Kathmandu to Pokhara Drive & Sightseeing. Scenic 6-7 hour drive to Pokhara with hotel check-in. Afternoon visit to Davis Fall, Gupteshwor Cave, and evening boating at Phewa Lake. Overnight in Pokhara.' },
      { day: 'Day 2', activity: 'Pokhara to Ghandruk. 4-hour jeep ride to Ghandruk with short hike. Lodge check-in, lunch, and village exploration including Gurung Museum visit and cultural show. Overnight in Ghandruk.' },
      { day: 'Day 3', activity: 'Ghandruk to Pokhara. Morning hike followed by return to Pokhara. Visit Mountain Museum and free evening for lakeside exploration. Overnight in Pokhara.' },
      { day: 'Day 4', activity: 'Pokhara to Kathmandu. Breakfast and return drive to Kathmandu, concluding your Ghandruk tour.' }
    ],
    locationDetails: [
      { 
        name: 'Ghandruk Highlights', 
        description: 'Gurung Museum, traditional stone houses, terrace farms, mountain viewpoints, cultural shows, and local hospitality.' 
      },
      { 
        name: 'Pokhara Highlights', 
        description: 'Davis Fall, Gupteshwor Cave, Phewa Lake boating, Mountain Museum, and lakeside exploration.' 
      }
    ],
    inclusions: [
      'Private vehicle (Kathmandu-Pokhara-Ghandruk-Kathmandu)',
      'Lodge/Homestay accommodation in Ghandruk and Pokhara',
      'Professional driver and guide service',
      'All entry permits and government taxes'
    ],
    exclusions: [
      'Personal travel insurance',
      'Tips for driver and guide',
      'Alcoholic beverages and laundry',
      'International flights'
    ],
    note: "The ideal seasons are Autumn (Sept-Nov) for clear views and Spring (March-May) for rhododendron blooms. Flexible package options are available for groups."
  },
  {
    id: 'manthali-tour-kathmandu',
    title: 'Manthali Tour From Kathmandu',
    duration: '1 Day / Overnight',
    location: 'Ramechhap, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766654581/manthali_er9uky.jpg', 1200),
    description: "A scenic 130 km drive from Kathmandu to Manthali, the gateway to Lukla and the Everest region. This route is essential for trekkers seeking reliable flight connections to Lukla, bypassing Kathmandu's weather delays while enjoying the picturesque hills and rivers of Ramechhap.",
    highlights: [
      'Scenic drive along the Araniko Highway with mountain vistas',
      'Reliable alternative for Lukla flight connections',
      'Visit historic Panauti and the vibrant Ramechhap Bazaar',
      'Picturesque views of the Sun Koshi River at Dolalghat',
      'Explore Newari culture and medieval architecture at Bhaktapur'
    ],
    itinerary: [
      { day: 'Morning', activity: 'Early morning pickup from Kathmandu. Drive through Bhaktapur and Dhulikhel.' },
      { day: 'Mid-day', activity: 'Scenic stops at Dolalghat and Panauti. Lunch along the Sun Koshi River.' },
      { day: 'Afternoon', activity: 'Arrival at Manthali. Transfer to Manthali/Ramechhap Airport for flight or overnight stay.' }
    ],
    locationDetails: [
      { name: 'Manthali Airport', description: 'Strategic departure point for Lukla flights, especially during peak trekking seasons.' },
      { name: 'Dhulikhel', description: 'Charming hilltop town with panoramic views of Langtang and Everest.' },
      { name: 'Dolalghat', description: 'Famous riverside spot at the confluence of the Indravati and Sun Koshi rivers.' },
      { name: 'Ramechhap Bazaar', description: 'Bustling local market offering authentic handicrafts and local street food.' }
    ],
    inclusions: [
      'Private vehicle (Sedan/Jeep/Hiace/Coaster/Sutlej) for the drop',
      'Professional experienced driver',
      'Fuel, parking fees, and road taxes',
      'Pickup from your hotel in Kathmandu'
    ],
    exclusions: [
      'Meals and beverages',
      'Accommodation in Manthali',
      'Lukla flight tickets',
      'Personal expenses and tips'
    ],
    note: "Vehicle Rates: Sedan (4 Seater) NPR 12,000 | Jeep (9 Seater) NPR 18,000 | Hiace (14 Seater) NPR 22,000 | Coaster (21 Seater) NPR 35,000. Perfect for flight connections!"
  },
  {
    id: 'dhulikhel-tour-1n2d',
    title: 'Dhulikhel and Namobuddha Tour',
    duration: '2 Days',
    location: 'Dhulikhel, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766655430/namobuddha_mov7xh.jpg', 1200),
    description: "Dhulikhel (1550m) is one of Nepal's most picturesque hilltops, offering panoramic views of Everest, Ganesh Himal, and Langtang. Historically a trade route to Tibet, it's rich in Newari architecture and home to sacred sites like Namobuddha.",
    highlights: [
      'Mesmerizing views of Everest, Ganesh Himal, and Langtang',
      'Stunning Himalayan sunrise and sunset from the viewpoint',
      'World\'s highest Shiva statue (144 ft) at Sanga',
      'Ancient Newari architecture and culture',
      'Spiritual visit to the sacred Namobuddha Stupa'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive KTM to Dhulikhel via Bhaktapur Durbar Square and Sanga (Lord Shiva Statue). Overnight at Guest House.' },
      { day: 'Day 2', activity: 'Sunrise viewing from Dhulikhel viewpoint. Sightseeing at Namobuddha and return to Kathmandu.' }
    ],
    locationDetails: [
      { name: 'Bhaktapur Durbar Square', description: 'UNESCO site known for medieval art, wooden windows, and historical palaces.' },
      { name: 'Sanga (Kailashnath)', description: 'The tallest statue of Lord Shiva in the world, standing at 144 feet.' },
      { name: 'Namobuddha', description: 'A sacred Buddhist site where Lord Buddha is believed to have fed his flesh to a hungry tigress.' },
      { name: 'Dhulikhel Viewpoint', description: 'Elevated vantage point with sweeping vistas of the central Himalayas.' }
    ],
    inclusions: [
      'Private vehicle (car/jeep/hiace) for the entire trip',
      '1-night stay in a standard/deluxe guest house (twin-sharing)',
      'Breakfast at the hotel',
      'Guided sightseeing and all applicable entrance fees',
      'All government and local taxes'
    ],
    exclusions: [
      'Extra meals, beverages, and snacks',
      'Travel and medical insurance',
      'Adventure activities like zip-lining',
      'Tips for guides and drivers'
    ],
    note: "Dhulikhel is an easy-grade tour suitable all year round for families and scenic lovers."
  },
  {
    id: 'muktinath-jeep-tour-4-days',
    title: 'Muktinath Jeep Tour (3 Night 4 Days)',
    duration: '4 Days',
    location: 'Mustang, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503744/muktinath_e9txvl.jpg', 1200),
    description: "Are you looking a Jeep rental service in kathmandu for Muktinath Jeep Tour? Muktinath temple, at an elevation of 3,800 m is a sacred Hindu and Buddhist pilgrimage site in the Mustang district. 3 nights 4 days Muktinath tour is a perfect short family vacation trip close to nature and culture.",
    highlights: [
      'Sacred Muktinath temple at an altitude of 3,800 m',
      'Lord Vishnu temple, 108 water springs, perennial burning flame',
      'Beautiful mountainous landscapes and a peaceful ambiance',
      'Kaligandaki River and holy Shaligram fossils',
      'Splendid views of snowy peaks such as Annapurna, Dhaulagiri, Nilgiri, etc.'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive from Kathmandu to Tatopani (1190 m) - 12 to 13 hours.' },
      { day: 'Day 2', activity: 'Drive from Tatopani to Muktinath (3800 m) - 4 hours. Visit temple, Jwala Mai, and 108 springs.' },
      { day: 'Day 3', activity: 'Drive from Muktinath to Tatopani (1190 m) - 4 hours.' },
      { day: 'Day 4', activity: 'Return to Kathmandu (1400 m) - 12 to 13 hours.' }
    ],
    locationDetails: [
      { name: 'Muktinath Temple', description: 'Sacred pilgrimage site nestled amidst the Annapurna range.' },
      { name: 'Tatopani', description: 'Famous for its natural hot springs, a perfect place to relax after a long drive.' }
    ],
    inclusions: ['Private 4WD Jeep', 'A/C Vehicle & experienced driver', 'Fuel & all expenses', 'Government and local toll/taxes'],
    exclusions: ['Accommodation', 'Meals', 'Entrance fees', 'Tips for guide & driver'],
    note: "We recommend 4WD Mahindra Scorpio, Toyota Landcruiser, Toyota Hilux for comfortable Muktinath jeep tour."
  },
  {
    id: 'sukute-beach-tour',
    title: 'Sukute Beach Tour From Kathmandu',
    duration: '1-2 Days',
    location: 'Sindhupalchok, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503438/Sukute-Beach_xuwf4g.jpg', 1200),
    description: "Sukute beach is located in the Sindhupalchok district. The distance is 68 km, taking 1.5 to 2 hours. Enjoy rafting, hikes, or simply relaxing by the Tama Koshi River.",
    highlights: [
      'Tama Koshi River serene beauty',
      'Exciting activities like rafting and hikes',
      'Nearest beach destination from Kathmandu',
      'Hassle-free drop and pickup services'
    ],
    itinerary: [
      { day: 'Morning', activity: 'Pickup from Kathmandu and drive to Sukute Beach.' },
      { day: 'Daytime', activity: 'Enjoy rafting, swimming, or trekking along the riverbank.' },
      { day: 'Evening', activity: 'Pickup for return to Kathmandu or overnight stay (resort separate).' }
    ],
    locationDetails: [{ name: 'Sukute Beach', description: 'Popular beach destination near Kathmandu for weekend fun.' }],
    inclusions: ['Private ground transportation with A/C vehicle', 'Vehicle and Driver related expenses', 'All government and local toll/taxes'],
    exclusions: ['Tourist guide', 'Lunch & dinner', 'Tips for guide & driver'],
    note: "We only provide transportation services in Nepal. Resort/Hotel booking is separate."
  },
  {
    id: 'bhaktapur-nagarkot-6hr',
    title: 'Bhaktapur and Nagarkot Sightseeing (6 hrs)',
    duration: '6 Hours',
    location: 'Bhaktapur & Nagarkot',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502393/bhna_yyxomg.jpg', 1200),
    description: "Explore the cultural heritage of Bhaktapur and the breathtaking Himalayan views of Nagarkot in this compact 6-hour tour.",
    highlights: [
      'Nyatapola Temple & 55-Window Palace',
      'Bhaktapur cultural heritage exploration',
      'Nagarkot Himalayan sunrise and sunset',
      'Dattatreya Square attractions'
    ],
    itinerary: [
      { day: 'Stop 1', activity: 'Visit Bhaktapur Durbar Square, Nyatapola Temple, and 55-Window Palace.' },
      { day: 'Stop 2', activity: 'Drive to Nagarkot for panoramic mountain vistas.' }
    ],
    locationDetails: [
      { name: 'Bhaktapur', description: 'Famous for its preservation of medieval art and architecture.' },
      { name: 'Nagarkot', description: 'Hilltop perch offering views of the central Himalayas.' }
    ],
    inclusions: ['Private ground transportation with A/C vehicle', 'Vehicle and Driver related expenses', 'All government and local toll/taxes'],
    exclusions: ['Tourist guide', 'Lunch & dinner', 'Tips for guide & driver']
  },
  {
    id: 'shivapuri-hike-drop-pickup',
    title: 'Shivapuri Hike drop and pickup',
    duration: 'Day Tour',
    location: 'Shivapuri National Park',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    description: "Shivpuri (32 km from KTM) offers amazing trekking. Best time: March-May and Sept-Dec. Hike lasts 6-7 hours through lush forests.",
    highlights: [
      'Lush green forests and sacred Bagdwar',
      'Stunning mountain range and night views of valley',
      'Spiritual Haven starting from Budhanilkantha',
      'Highest point Shivapuri Peak'
    ],
    itinerary: [
      { day: 'Morning', activity: 'Pickup from Kathmandu and drive to Budhanilkantha (1 hr 40 min).' },
      { day: 'Daytime', activity: 'Start 6-7 hour hike. Enjoy lunch in nature.' },
      { day: 'Evening', activity: 'Return to base for pickup and transfer back to hotel.' }
    ],
    locationDetails: [{ name: 'Budhanilkantha', description: 'Sacred site of the sleeping Vishnu, the start point of the hike.' }],
    inclusions: ['Comfortable air-conditioned private vehicle', '24/7 pickup and drop service'],
    exclusions: ['National park entry fees', 'Meals', 'Guide']
  },
  {
    id: 'dakshinkali-pharping-kirtipur-4hr',
    title: 'Dakshinkali, Pharping and Kirtipur sightseeing tour (4 hr)',
    duration: '4 Hours',
    location: 'South Kathmandu',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/daphki_gpq66g.jpg', 1200),
    description: "Immerse yourself in serenity and historical charm. See Dakshinkali, Pharping, and Kirtipur in just 4 hours.",
    highlights: [
      'Scenic and short drive to Dakshinkali',
      'Sacred temple in a serene wooded landscape',
      'Breathtaking hillside views in Pharping',
      'Historical charm and Newari heritage of Kirtipur'
    ],
    itinerary: [
      { day: 'Stop 1', activity: 'Visit Dakshinkali Temple (21 km from Kathmandu).' },
      { day: 'Stop 2', activity: 'Explore Pharping Asur Cave and monasteries.' },
      { day: 'Stop 3', activity: 'Visit Kirtipur ancient temples and hilltop views.' }
    ],
    locationDetails: [
      { name: 'Kirtipur', description: 'Strategic hilltop location with panoramic valley views.' }
    ],
    inclusions: ['Private ground transportation with A/C vehicle', 'Vehicle and Driver related expenses', 'All government and local toll/taxes'],
    exclusions: ['Tourist guide', 'Lunch & dinner', 'Tips']
  },
  {
    id: 'patan-doleshwor-4hr',
    title: 'Patan and Doleshwor Sightseeing (4hr)',
    duration: '4 Hours',
    location: 'Patan & Bhaktapur',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766655768/doleshwor_cxhpin.jpg', 1200),
    description: "Discover the wonders of Patan's regal palaces and find spiritual solace at the revered Doleshwor Mahadeva Temple (Lord Shiva's head).",
    highlights: [
      'Patan Durbar Square regal palaces and temples',
      'Krishna Temple stone carvings',
      'Doleshwor Mahadev (Head of Kedarnath)',
      'Spiritual tranquility in a calm environment'
    ],
    itinerary: [
      { day: 'Stop 1', activity: 'Patan Sightseeing (8.1 km from KTM). Explore Durbar Sq and Golden Temple.' },
      { day: 'Stop 2', activity: 'Drive to Doleshwor Mahadev Temple (15 km from KTM) for worship.' }
    ],
    locationDetails: [{ name: 'Doleshwor', description: 'Important holy temple in Suryabinayak.' }],
    inclusions: ['Private ground transportation', 'Fuel and driver expenses'],
    exclusions: ['Meals', 'Entrance fees']
  },
  {
    id: 'halesi-mahadev-khotang-3d',
    title: 'Halesi Mahadev Khotang (3 Days)',
    duration: '3 Days',
    location: 'Eastern Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504243/halesi_k6ev4f.jpg', 1200),
    description: "Haleshi Mahadev in Khotang is a profound spiritual trip. Captivating caves, stunning vistas, and sacred temples await in Eastern Nepal.",
    highlights: [
      'Mystical Halesi-Maratika Cave',
      'Eastern Nepal stunning hill vistas',
      'Spiritual immersion in Khotang region',
      '8 to 9-hour scenic drive (220 km)'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive Kathmandu to Halesi Khotang (approx. 220 km). Stay near temple.' },
      { day: 'Day 2', activity: 'Explore Halesi Mahadev Temple and sacred cave. Feel the resonance of history.' },
      { day: 'Day 3', activity: 'Return to Kathmandu reflecting on spiritual wonders.' }
    ],
    locationDetails: [{ name: 'Halesi-Maratika Cave', description: 'Mystical cave for spiritual and meditative retreats.' }],
    inclusions: ['Private A/C Vehicle', 'Professional Guide (if needed)', 'All government and local toll/taxes'],
    exclusions: ['Meals', 'Accommodation', 'Personal expenses', 'Tips']
  },
  {
    id: 'ktm-nagarkot-pokhara-5d',
    title: 'Kathmandu Nagarkot Pokhara Tour (5 Days)',
    duration: '5 Days',
    location: 'Central Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/kanapo_xqhnuw.jpg', 1200),
    description: "The Golden Triangle of Nepal. Experience culture, nature, and hill stations in Kathmandu, Nagarkot, and Pokhara.",
    highlights: [
      'UNESCO Heritage sites of Kathmandu',
      'Nagarkot mesmerising Himalayan sunrise',
      'Scenic drive to Pokhara (Phewa Lake)',
      'Sarangkot breathtaking sunrise viewpoint'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Kathmandu Sightseeing (Durbar Sq, Pashupati, Boudha) and drive to Nagarkot.' },
      { day: 'Day 2', activity: 'Nagarkot Sunrise. Explore beautiful spots of Nagarkot hill.' },
      { day: 'Day 3', activity: 'Drive Nagarkot to Pokhara (225 km, 6-7 hours). Evening at Phewa Lake.' },
      { day: 'Day 4', activity: 'Pokhara Sightseeing. Sarangkot viewpoint for mountain sunrise. Return to KTM.' },
      { day: 'Day 5', activity: 'Final Departure via International Airport.' }
    ],
    locationDetails: [{ name: 'Sarangkot', description: 'Vantage point for views of Annapurna and Machhapuchhre.' }],
    inclusions: ['Airport pickups and drops', 'Private A/C vehicle', 'Professional English-speaking guide'],
    exclusions: ['Entrance fees', 'Lunch & dinner', 'Visa fees']
  },
  {
    id: 'narsima-dham-2d',
    title: 'Kathmandu to Narsima Dham (2 Days)',
    duration: '2 Days',
    location: 'Dhading, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766655643/narshim_xkcybz.jpg', 1200),
    description: "Visit the peaceful Hindu temple dedicated to God Narsima in Salyantaar Dhading, between the Netrawati and Budi Gandaki rivers.",
    highlights: [
      'Sacred Narsima Dham temple',
      'Beautiful art and design of the temple',
      'Scenic drive through Dhading hills',
      'Peaceful river confluence setting'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'KTM to Salyantaar (140 km, 6 hours). Visit the God Narsima temple. Stay overnight.' },
      { day: 'Day 2', activity: 'Worship and return to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Salyantaar', description: 'A calm place between two pretty rivers, Netrawati and Budi Gandaki.' }],
    inclusions: ['Private A/C vehicle', 'Airport pickups/drops', 'English speaking guide'],
    exclusions: ['Meals', 'Accommodation']
  },
  {
    id: 'kalinchok-tour-3d',
    title: 'Kathmandu to Kalinchok Tour (3 Days)',
    duration: '3 Days',
    location: 'Dolakha, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504099/kalinchowk_upxadz.jpg', 1200),
    description: "Discover Kalinchok gem. Marvel at Gauri Shankar from its vantage point. Best visited in winter for snow delight.",
    highlights: [
      'Magic of snow-covered Kalinchok (Dec-Feb)',
      'Views of Gauri Shankar and Langtang ranges',
      'Summit temple of Goddess Kali (Sumeru Parvat)',
      'Driving through beautiful green countryside'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'KTM to Kalinchok (150 km) with photo and meal breaks.' },
      { day: 'Day 2', activity: 'Kalinchok exploration, fun in the snow, and temple visit.' },
      { day: 'Day 3', activity: 'Return to Kathmandu with unforgettable moments.' }
    ],
    locationDetails: [{ name: 'Sumeru Parvat', description: 'Summit where Goddess Kali is believed to have engaged in meditation.' }],
    inclusions: ['Private A/C Vehicle', 'Guide', 'Airport pickup/drop'],
    exclusions: ['Cable car tickets', 'Meals']
  },
  {
    id: 'ktm-chitwan-tour-7d',
    title: 'Kathmandu Chitwan Tour (7 Days)',
    duration: '7 Days',
    location: 'Heritage & Jungle',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504165/chitwan_vjv7rk.jpg', 1200),
    description: "Combine cultural heritage of Kathmandu valley with the wildlife and nature of Chitwan National Park.",
    highlights: [
      'Ancient Kingdoms of KTM, Bhaktapur, Patan',
      'Jungle safari in Chitwan National Park',
      'See one-horned rhinos & Bengal tigers',
      'Rafting and canoe trip on Rapti river'
    ],
    itinerary: [
      { day: 'Day 1-3', activity: 'Arrival and exploration of Kathmandu, Bhaktapur and Patan heritage sites.' },
      { day: 'Day 4', activity: 'Drive to Chitwan. Explore Sauraha and jungle beauty.' },
      { day: 'Day 5', activity: 'Full day forest tour: Canoeing, Elephant bathing, and Safari.' },
      { day: 'Day 6', activity: 'Elephant breeding center visit and return to Kathmandu.' },
      { day: 'Day 7', activity: 'Final shopping and departure.' }
    ],
    locationDetails: [{ name: 'Chitwan National Park', description: 'Nepal first national park, home to the one-horned rhinoceros.' }],
    inclusions: ['Private A/C Vehicle', 'Safari activities', 'English speaking guide'],
    exclusions: ['Entrance fees', 'Personal expenses']
  },
  {
    id: 'grand-nepal-tour-11d',
    title: 'Kathmandu, Pokhara, Lumbini, Tansen, Chitwan & Nagarkot Tour (11 Days)',
    duration: '11 Days',
    location: 'Across Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502395/kpltcn_pcimgs.jpg', 1200),
    description: "The ultimate cross-country odyssey. Natural beauty, world heritage sites, and historical monuments across 6 famous cities.",
    highlights: [
      'Trip around all world heritage sites',
      'Lumbini - Sacred birthplace of Lord Buddha',
      'Jeep safari in Chitwan National Park',
      'Palpa Rani Mahal and Tansen history',
      'Panoramic Himalayas in Sarangkot Pokhara'
    ],
    itinerary: [
      { day: 'Day 1-2', activity: 'Arrival and Kathmandu sightseeing (Swayambhu, Pashupati, Boudha).' },
      { day: 'Day 3', activity: 'Kathmandu to Chitwan. Jungle safari and activities.' },
      { day: 'Day 4', activity: 'Chitwan to Lumbini. Explore Maya Devi Temple.' },
      { day: 'Day 5', activity: 'Lumbini to Palpa. Visit Rani Mahal and Tansen.' },
      { day: 'Day 6-7', activity: 'Palpa to Pokhara. Boat at Phewa Lake and sightseeing.' },
      { day: 'Day 8-9', activity: 'Pokhara to Bandipur and return towards Kathmandu via Manakamana.' },
      { day: 'Day 10-11', activity: 'Bhaktapur and Nagarkot sunset tour. Airport drop.' }
    ],
    locationDetails: [{ name: 'Rani Mahal', description: 'Historic palace in Palpa built on the banks of the Gandaki River.' }],
    inclusions: ['Private A/C Vehicle', 'Safari activities', 'English speaking guide'],
    exclusions: ['Entrance fees', 'Personal bills']
  },
  {
    id: 'ktm-nagarkot-tour-5d',
    title: 'Kathmandu Nagarkot Tour (5 Days)',
    duration: '5 Days',
    location: 'Heritage & Hilltop',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766504035/Nagarkot-1_y88xx0.jpg', 1200),
    description: "The ideal way to see Kathmandu Valley medieval cities and the Everest vistas in Nagarkot.",
    highlights: [
      'Three medieval cities: KTM, Patan, Bhaktapur',
      'Nagarkot sunrise vistas of Mount Everest',
      '2,000 years old Swayambhunath chaitya',
      'UNESCO Heritage sites throughout the valley'
    ],
    itinerary: [
      { day: 'Day 1-2', activity: 'Arrival. Visit Swayambhu, Patan Durbar Sq, and Golden Temple.' },
      { day: 'Day 3', activity: 'Nagarkot Sunrise. Changu Narayan ancient temple visit.' },
      { day: 'Day 4', activity: 'Pashupati, Boudha and Kathmandu Durbar Square exploration.' },
      { day: 'Day 5', activity: 'Thamel shopping and airport drop.' }
    ],
    locationDetails: [{ name: 'Bhaktapur', description: 'The capital of Nepal until the 15th century during the Malla Empire.' }],
    inclusions: ['Private A/C Vehicle', 'English speaking guide', 'Airport pickup/drop'],
    exclusions: ['Entrance fees', 'Meals']
  },
  {
    id: 'ktm-bandipur-pokhara-7d',
    title: 'Kathmandu Bandipur Pokhara Tour (7 Days)',
    duration: '7 Days',
    location: 'Scenic Central',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/kabapo_uif6ci.jpg', 1200),
    description: "Explore the lake city of Pokhara and the traditional village of Bandipur. Nature beauty meets Newari culture.",
    highlights: [
      'Pokhara at the lap of Annapurna range',
      'Bandipur Newari hospitality and architecture',
      'World Peace Stupa and Phewa Lake boating',
      'Ancient heritage of Kathmandu Buddhist culture'
    ],
    itinerary: [
      { day: 'Day 1-2', activity: 'Arrival. Discover history and culture of Kathmandu valley.' },
      { day: 'Day 3', activity: 'Drive KTM to Bandipur. Explore caves and cultural places.' },
      { day: 'Day 4-5', activity: 'Bandipur to Pokhara. Full day caves, museums and boating.' },
      { day: 'Day 6-7', activity: 'Return drive and final goodbye.' }
    ],
    locationDetails: [{ name: 'Bandipur', description: 'A hilltop settlement with its preserved traditional architecture.' }],
    inclusions: ['Private A/C Vehicle', 'English speaking guide', 'Airport transfer'],
    exclusions: ['Meals', 'Bar bills']
  },
  {
    id: 'manakamana-darshan-day-tour',
    title: 'Manakamana Darshan Day Tour',
    duration: 'Day Tour',
    location: 'Gorkha, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503892/manakamana_eihls8.jpg', 1200),
    description: 'Manakamana is a popular Hindu pilgrimage site at 1,300 m. Dedicated to Goddess Bhagwati, believed to fulfill wishes.',
    highlights: ['Exciting Cable Car ride', 'Views of Mt. Manaslu', 'Traditional Pagoda-style temple'],
    itinerary: [
      { day: 'Morning', activity: 'Drive to Kurintar. Cable car ride to the shrine.' },
      { day: 'Mid-day', activity: 'Worship and hilltop views. Return to KTM.' }
    ],
    locationDetails: [{ name: 'Kurintar', description: 'Gateway for the cable car aerial journey.' }],
    inclusions: ['Private Vehicle', 'Fuel/Taxes'],
    exclusions: ['Cable car tickets', 'Meals']
  },
  {
    id: 'sankhu-nagarkot-changu-narayan-tour',
    title: 'Sankhu Nagarkot Changu Narayan Day Tour',
    duration: 'Day Tour',
    location: 'Nagarkot & Bhaktapur',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502395/sanach_iqtqqf.jpg', 1200),
    description: 'Visit ancient Sankhu, Nagarkot for mountain views, and Changu Narayan UNESCO heritage.',
    highlights: ['Ancient historical Sankhu town', 'Nagarkot sunrise vistas', 'Oldest Changu Narayan temple'],
    itinerary: [{ day: 'Day Tour', activity: 'KTM to Sankhu, then Nagarkot, final stop Changu Narayan.' }],
    locationDetails: [{ name: 'Sankhu', description: 'Historical Newari town with Bajrayogini temple.' }],
    inclusions: ['Private Transport'],
    exclusions: ['Entrance Fees']
  },
  {
    id: 'dakshinkali-pharping-kirtipur-full',
    title: 'Dakshinkali Pharping Kirtipur Day Tour (Full Day)',
    duration: 'Full Day',
    location: 'South Kathmandu',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/daphki_gpq66g.jpg', 1200),
    description: 'A deep dive into the spiritual southwest. Explore sacred shrines and ancient Newari cities.',
    highlights: ['Dakshinkali sacred shrine', 'Pharping monasteries', 'Kirtipur hilltop vistas'],
    itinerary: [{ day: 'Full Day', activity: 'Morning Dakshinkali. Afternoon Pharping & Kirtipur.' }],
    locationDetails: [{ name: 'Kirtipur', description: 'Strategic hilltop with ancient temples.' }],
    inclusions: ['Private Vehicle'],
    exclusions: ['Meals']
  },
  {
    id: 'sanga-bhaktapur-patan-tour',
    title: 'Sanga, Bhaktapur and Patan Sightseeing Tour',
    duration: 'Day Tour',
    location: 'Valley Exploration',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502394/sabhpa_nynqdu.jpg', 1200),
    description: 'See the world’s 2nd tallest Shiva statue and the historic squares of the valley.',
    highlights: ['Sanga Mahadev Statue (143ft)', 'Bhaktapur Newari art', 'Patan museum and squares'],
    itinerary: [{ day: 'Day Tour', activity: 'Sanga first, then Bhaktapur and Patan squares.' }],
    locationDetails: [{ name: 'Sanga', description: 'Home to the massive Shiva statue.' }],
    inclusions: ['Private Vehicle'],
    exclusions: ['Entrance Fees']
  },
  {
    id: 'chandragiri-swayambhu-ktm-tour',
    title: 'Chandragiri Swayambhunath Kathmandu Durbar Square Tour',
    duration: 'Day Tour',
    location: 'Kathmandu Valley',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766502393/csd_vckxlw.jpg', 1200),
    description: 'Hilltop views via cable car followed by heritage at Monkey Temple and city center.',
    highlights: ['Chandragiri Cable Car', 'Monkey Temple panoramas', 'Historic Durbar Square'],
    itinerary: [{ day: 'Day Tour', activity: 'Morning Chandragiri. Afternoon Swayambhu & KTM center.' }],
    locationDetails: [{ name: 'Chandragiri Hill', description: 'Cable car ride with mountain panoramas.' }],
    inclusions: ['Private Transport'],
    exclusions: ['Tickets']
  },
  {
    id: 'boudhanath-pashupati-doleshwor-tour',
    title: 'Boudhanath Pashupatinath Doleshwor Mahadev Tour',
    duration: 'Day Tour',
    location: 'Religious Circuit',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766501698/1_gu6hvs.jpg', 1200),
    description: 'Visit major destinations of Kathmandu & Bhaktapur city. Recommended for all Hindu and Buddhist seekers.',
    highlights: ['Largest Stupa in Nepal', 'Lord Shiva’s Sacred Pashupati', 'Kedarnath head connection'],
    itinerary: [
      { day: 'Morning', activity: 'Visit Boudhanath Stupa and Tibetan markets.' },
      { day: 'Mid-day', activity: 'Pashupatinath Darshan and Doleshwor Mahadev.' }
    ],
    locationDetails: [{ name: 'Doleshwor', description: 'Important holy temple in Suryabinayak.' }],
    inclusions: ['Private A/C Transport', 'Driver Expenses', 'Insurance'],
    exclusions: ['Entrance Fees', 'Meals']
  },
  {
    id: 'muktinath-jeep-tour-5-days',
    title: 'Muktinath Jeep Tour (4 Night 5 days)',
    duration: '5 Days',
    location: 'Mustang, Nepal',
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1766503744/muktinath_e9txvl.jpg', 1200),
    description: "Are you looking a Jeep rental service in kathmandu for Muktinath Jeep Tour? Muktinath temple, at an elevation of 3,800 m is a sacred Hindu and Buddhist pilgrimage site in the Mustang district. 4 nights 5 days Muktinath tour is a perfect short family vacation trip close to nature and culture.",
    highlights: [
      'Highest-situated Muktinath temple at 3,800 m',
      'Lord Vishnu temple, 108 water springs, perennial burning flame',
      'Scenic drives and natural beauty of Mustang',
      'Views of Annapurna, Dhaulagiri, Nilgiri'
    ],
    itinerary: [
      { day: 'Day 1', activity: 'Drive from Kathmandu to Pokhara. Explore Lakeside.' },
      { day: 'Day 2', activity: 'Drive from Pokhara to Jomsom. Pass through scenic villages.' },
      { day: 'Day 3', activity: 'Drive Jomsom to Muktinath (3800 m) and return to Tatopani.' },
      { day: 'Day 4', activity: 'Drive Tatopani back to Pokhara.' },
      { day: 'Day 5', activity: 'Return journey to Kathmandu.' }
    ],
    locationDetails: [{ name: 'Jomsom', description: 'Gateway to Upper Mustang and spiritual lands.' }],
    inclusions: ['Private Jeep', 'Experienced Driver', 'Taxes'],
    exclusions: ['Meals', 'Accommodation']
  }
];
