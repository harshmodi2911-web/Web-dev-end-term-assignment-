export function resolveAsset(relativePath) {
  const base =
    typeof document !== 'undefined' && document.documentElement.dataset.assetBase
      ? document.documentElement.dataset.assetBase
      : '';
  return `${base}${relativePath}`;
}

export const RESTAURANT_IMAGES = {
  banquetHall: 'assets/images/banquet-hall.jpg',
  vegBiryani: 'assets/images/veg-biryani.jpg',
  garlicBread: 'assets/images/garlic-bread.jpg',
  rooftopEvening: 'assets/images/rooftop-evening.jpg',
  cashewCurry: 'assets/images/cashew-curry.jpg',
  vegManchurian: 'assets/images/veg-manchurian.jpg',
};

export const RESTAURANT_LINKS = {
  phoneHref: 'tel:+919826045033',
  phoneDisplay: '+91 98260 45033',
  whatsappNumber: '919826045033',
  whatsappDisplay: '+91 98260 45033',
  whatsappHref:
    'https://wa.me/919826045033?text=Hello%20Jharokha%20Fine%20Dine%2C%20I%20would%20like%20to%20enquire%20about%20a%20table%20reservation.',
  banquetWhatsappHref:
    'https://wa.me/919826045033?text=Hello%20Jharokha%20Fine%20Dine%2C%20I%20would%20like%20to%20enquire%20about%20the%20AC%20Banquet%20Hall%20for%20200-250%20guests.',
  instagramHref: 'https://www.instagram.com/jharokhaburhanpur/',
  instagramHandle: '@jharokhaburhanpur',
  zomatoHref: 'https://www.zomato.com/',
  swiggyHref: 'https://www.swiggy.com/',
  googleMapsShareHref: 'https://maps.google.com/?q=Jharokha+Fine+Dine+Restaurant+Sindhi+Basti+Burhanpur',
  banquetMapsHref: 'https://maps.google.com/?q=Jharokha+Fine+Dine+Restaurant+Sindhi+Basti+Burhanpur',
};

export const HERO_SLIDES = [
  {
    id: 'rooftop-evening',
    badgeText: '100% Pure Vegetarian',
    eyebrowSub: 'ROOFTOP & INDOOR FINE DINE',
    titlePrefix: 'Signature Crispy',
    titleEmphasis: 'Veg Manchurian',
    description:
      'Golden vegetable dumplings tossed in aromatic soy-garlic reduction with spring scallions—crafted fresh for unhurried evening dining under our starlit rooftop.',
    priceLabel: 'CHEF SIGNATURE',
    priceValue: '₹280',
    primaryCtaLabel: 'Explore Menu',
    primaryCtaHref: '#menu',
    primaryCtaNav: 'Pure-Veg Menu',
    secondaryCtaLabel: 'Book a Table',
    secondaryCtaHref: '#contact',
    secondaryCtaNav: 'Reservations',
    secondaryCtaExternal: false,
    archLabel: 'EVENING ROOFTOP',
    image: RESTAURANT_IMAGES.vegManchurian,
    imageAlt: 'Signature Crispy Veg Manchurian tossed in aromatic soy-garlic gravy at Jharokha',
    crestText: 'ROOFTOP TERRACE • EVENING FINE DINE • ',
    crestMain: '3 PM',
    crestSub: 'TO 11 PM',
  },
  {
    id: 'royal-dum-biryani',
    badgeText: '100% Pure Veg & Jain',
    eyebrowSub: 'ROYAL DUM KITCHEN',
    titlePrefix: 'Royal Kaju',
    titleEmphasis: 'Dum Biryani',
    description:
      'Long-grain saffron basmati rice slow-cooked with roasted cashews, farm vegetables, and hand-pounded spices—available in dedicated Jain preparation.',
    priceLabel: 'ROYAL DUM CLASSIC',
    priceValue: '₹340',
    primaryCtaLabel: 'Explore Menu',
    primaryCtaHref: '#menu',
    primaryCtaNav: 'Pure-Veg Menu',
    secondaryCtaLabel: 'Book a Table',
    secondaryCtaHref: '#contact',
    secondaryCtaNav: 'Reservations',
    secondaryCtaExternal: false,
    archLabel: 'ROYAL DUM KITCHEN',
    image: RESTAURANT_IMAGES.vegBiryani,
    imageAlt: 'Royal Kaju Veg Dum Biryani topped with roasted cashews and fresh coriander',
    crestText: '100% PURE VEG • JAIN OPTIONS • BURHANPUR • ',
    crestMain: 'JHAROKHA',
    crestSub: 'PURE VEG',
  },
  {
    id: 'ac-banquet-hall',
    badgeText: '100% Pure Vegetarian',
    eyebrowSub: 'AIR-CONDITIONED BANQUET',
    titlePrefix: 'Celebrations for',
    titleEmphasis: '250 Guests',
    description:
      'Host engagements, milestone birthdays, and family feasts in our fully air-conditioned banquet hall with custom pure-vegetarian & Jain catering.',
    priceLabel: 'GUEST CAPACITY',
    priceValue: '200–250',
    primaryCtaLabel: 'Banquet Details',
    primaryCtaHref: '#banquet',
    primaryCtaNav: 'AC Banquet Hall',
    secondaryCtaLabel: 'Enquire on WhatsApp',
    secondaryCtaHref: RESTAURANT_LINKS.banquetWhatsappHref,
    secondaryCtaExternal: true,
    archLabel: '200-250 GUESTS',
    image: RESTAURANT_IMAGES.banquetHall,
    imageAlt: 'Jharokha Air-Conditioned Banquet Hall seating for 200 to 250 guests in Burhanpur',
    crestText: 'FULLY AC BANQUET • 200 TO 250 GUESTS • ',
    crestMain: 'ROYAL',
    crestSub: 'EVENTS',
  },
];

export const MENU_CATEGORIES = [
  {
    id: 'starters',
    heading: 'Tandoor & Starters',
    items: [
      {
        name: 'Signature Veg Manchurian',
        price: '₹280',
        description:
          'Crisp vegetable florets simmered in roasted garlic, ginger, and spring-onion soy glaze.',
      },
      {
        name: 'Paneer Angara Tikka',
        price: '₹320',
        description:
          'Char-grilled cottage cheese cubes marinated in smoked Kashmiri chilli, curd, and carom.',
      },
      {
        name: 'Royal Hara Bhara Kabab',
        price: '₹260',
        description:
          'Spinach, green pea, and roasted cashew medallions pan-seared in pure ghee.',
      },
      {
        name: 'Crispy Corn Salt & Pepper',
        price: '₹240',
        description:
          'Golden baby corn and sweet kernels tossed with cracked black pepper and bell peppers.',
      },
    ],
  },
  {
    id: 'global',
    heading: 'Sizzlers & Continental',
    items: [
      {
        name: 'Herb Cheese Garlic Bread',
        price: '₹210',
        description:
          'Artisanal baked baguette topped with melted mozzarella, oregano, and garlic butter.',
      },
      {
        name: 'Jharokha Mexican Veg Sizzler',
        price: '₹420',
        description:
          'Cast-iron platter with herb rice, grilled paneer steak, sautéed greens, and smoky salsa.',
      },
      {
        name: 'Creamy Pink Sauce Penne',
        price: '₹310',
        description:
          'Al dente penne folded into velvety tomato-basil cream with olives and parmesan.',
      },
      {
        name: 'Baked Veg Au Gratin',
        price: '₹330',
        description:
          'Garden vegetables baked in rich béchamel sauce under a golden cheddar crust.',
      },
    ],
  },
  {
    id: 'rice',
    heading: 'Royal Rice & Biryani',
    items: [
      {
        name: 'Royal Kaju Veg Dum Biryani',
        price: '₹340',
        description:
          'Saffron-infused basmati steamed on dum with roasted cashews, paneer, and mint raita.',
      },
      {
        name: 'Kaju Curry & Tandoori Roti',
        price: '₹360',
        description:
          'Whole golden cashews simmered in velvety spiced tomato-cashew gravy with crisp rotis.',
      },
      {
        name: 'Hyderabadi Subz Handi Biryani',
        price: '₹310',
        description:
          'Fragrant spiced rice layered with seasonal vegetables, rose water, and caramelised onions.',
      },
      {
        name: 'Dal Tadka & Jeera Rice Platter',
        price: '₹270',
        description:
          'Slow-simmered yellow lentils tempered with cumin and red chillies beside ghee jeera rice.',
      },
    ],
  },
  {
    id: 'soups',
    heading: 'Soups, Chaat & Desserts',
    items: [
      {
        name: 'Veg Manchow Soup',
        price: '₹160',
        description:
          'Warm garlic-ginger broth with finely diced vegetables and crisp fried noodles.',
      },
      {
        name: 'Roasted Tomato Basil Velouté',
        price: '₹155',
        description:
          'Slow-roasted vine tomatoes finished with fresh cream and herbed croutons.',
      },
      {
        name: 'Banarasi Palak Patta Chaat',
        price: '₹190',
        description:
          'Crisp spinach leaves layered with chilled yoghurt, tamarind glaze, and pomegranate.',
      },
      {
        name: 'Warm Gulab Jamun & Vanilla',
        price: '₹140',
        description:
          'House-made cardamom khoya dumplings served warm alongside creamy vanilla bean scoop.',
      },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'rooftop-terrace',
    image: RESTAURANT_IMAGES.rooftopEvening,
    alt: 'Open-air rooftop terrace with warm string lights and family seating at Jharokha Burhanpur',
    caption: 'Starlit Rooftop Terrace & Evening Breeze',
    layoutClass: 'tall',
  },
  {
    id: 'royal-banquet',
    image: RESTAURANT_IMAGES.banquetHall,
    alt: 'Air-conditioned banquet hall with cane chairs and wooden dining tables',
    caption: 'Air-Conditioned Banquet Hall (200–250 Guests)',
    layoutClass: 'normal',
  },
  {
    id: 'kaju-curry',
    image: RESTAURANT_IMAGES.cashewCurry,
    alt: 'Rich Kaju Curry garnished with roasted cashews and fresh coriander beside tandoori roti',
    caption: 'Royal Kaju Curry & Clay-Oven Rotis',
    layoutClass: 'normal',
  },
  {
    id: 'dum-biryani',
    image: RESTAURANT_IMAGES.vegBiryani,
    alt: 'Aromatic saffron Veg Dum Biryani garnished with whole cashews and herbs',
    caption: 'Saffron Kaju Veg Dum Biryani',
    layoutClass: 'wide',
  },
  {
    id: 'garlic-bread',
    image: RESTAURANT_IMAGES.garlicBread,
    alt: 'Toasted herb and mozzarella cheese garlic bread slices',
    caption: 'Artisanal Herb & Mozzarella Garlic Bread',
    layoutClass: 'normal',
  },
  {
    id: 'veg-manchurian',
    image: RESTAURANT_IMAGES.vegManchurian,
    alt: 'Signature Veg Manchurian balls in glossy aromatic sauce',
    caption: 'House-Favourite Crispy Veg Manchurian',
    layoutClass: 'wide',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Best pure-vegetarian rooftop dining in Burhanpur. The Kaju Curry, Veg Biryani, and breezy evening ambiance made our family anniversary unforgettable.',
    author: 'Anirudh & Priya Deshmukh · Burhanpur',
  },
  {
    quote:
      'We hosted our daughter’s engagement for 230 guests in Jharokha’s AC banquet hall. The pure Jain menu arrangement and courteous staff impressed every relative.',
    author: 'Maheshwari Family · Sindhi Basti',
  },
  {
    quote:
      'Their Herb Cheese Garlic Bread and Veg Manchurian are unbeatable. Spotless kitchen, warm lighting, and prompt table service even on busy weekends.',
    author: 'Dr. Kavita Agrawal · Burhanpur',
  },
  {
    quote:
      'Finally a fine-dine restaurant where both elders and teenagers love the food equally—traditional North Indian curries alongside sizzling continental platters.',
    author: 'Saurabh Chhabra · Local Guest',
  },
];
