export const SITE = {
  name: 'LuvKush Farms',
  tagline: 'Your Private Celebration Destination',
  url: 'https://luvkushfarms.com',
  phone: '+91 88001 93337',
  phoneRaw: '+918800193337',
  whatsapp: '918800193337',
  address: 'Green Beauty Farms, Sector 135, Noida, Uttar Pradesh',
  addressShort: 'Green Beauty Farms, Sector 135, Noida',
  mapsShare: 'https://share.google/8qbwvbYfIX23kIAzx',
  mapsQuery: 'LuvKush Farms, Green Beauty Farms, Sector 135, Noida',
  lat: 28.48266,
  lng: 77.38899,
};

export const waLink = (text = 'Hi LuvKush Farms, I would like to enquire about booking the farmhouse.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const VISIT_MSG = 'Hi LuvKush Farms, I would like to schedule a visit to see the property.';

export const mapEmbed = `https://maps.google.com/maps?q=${SITE.lat},${SITE.lng}&z=16&output=embed`;
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${SITE.lat},${SITE.lng}`;

export const HIGHLIGHTS = [
  { value: '6', unit: 'Bigha', label: 'Private farmhouse', text: 'A spacious property with room for many kinds of private celebrations and events.' },
  { value: '200', unit: 'Guests', label: 'Event capacity', text: 'Room for family gatherings, wedding functions, birthdays and private events.' },
  { value: '6', unit: 'Bedrooms', label: 'Stay on site', text: 'Accommodation for guests and families who want to stay at the property.' },
  { value: '2', unit: 'Pools', label: 'Swimming pools', text: 'Poolside celebrations and leisure time with friends and family.' },
  { value: '2', unit: 'Cottages', label: 'Cottage houses', text: 'Two separate cottage houses, so families and guests can stay together yet have their own space.' },
  { value: '1', unit: 'Machan', label: 'Machan', text: 'A raised machan to sit out and enjoy the open view over the lawns and farm.' },
  { value: '3', unit: 'Gates', label: 'Three gates', text: 'Three separate gates for easy entry, exit and vendor access on event days.' },
  { value: 'Ample', unit: 'Parking', label: 'Ample parking', text: 'Plenty of parking space inside the property for your guests’ cars.' },
];

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/farmhouse-facilities/', label: 'The Farmhouse' },
  {
    label: 'Celebrations',
    children: [
      { href: '/wedding-venue-noida/', label: 'Weddings' },
      { href: '/mehndi-haldi-ceremony/', label: 'Mehndi & Haldi' },
      { href: '/sangeet-engagement-party/', label: 'Sangeet & Engagement' },
      { href: '/birthday-party-farmhouse-noida/', label: 'Birthday Parties' },
      { href: '/private-party-venue-noida/', label: 'Private Parties' },
      { href: '/family-gatherings/', label: 'Family Gatherings' },
      { href: '/corporate-events/', label: 'Corporate Events' },
    ],
  },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/about-us/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const EVENT_TYPES = [
  'Wedding / Marriage Function',
  'Sagai / Engagement',
  'Mehndi',
  'Haldi',
  'Sangeet',
  'Birthday Party',
  'Private Party',
  'Family Gathering / Stay',
  'Corporate Event',
  'Other',
];

export const PRICING = [
  { name: 'Day Party', price: '₹30,000', text: 'Book the farmhouse for your daytime party or function.', msg: 'Hi LuvKush Farms, I would like to book a Day Party (₹30,000). My date is: ' },
  { name: 'Day + Night Party / Stay', price: '₹50,000', text: 'Celebrate through the day and night, or stay over with family and friends.', msg: 'Hi LuvKush Farms, I would like to book a Day + Night Party / Stay (₹50,000). My date is: ' },
];

export const FAQS = [
  { q: 'Where is LuvKush Farms located?', a: 'LuvKush Farms is located at Green Beauty Farms, Sector 135, Noida, Uttar Pradesh.' },
  { q: 'How large is LuvKush Farms?', a: 'LuvKush Farms is spread across approximately 6 bigha.' },
  { q: 'How many guests can the farmhouse accommodate for events?', a: 'The event capacity is up to 200 guests, subject to event arrangements and layout.' },
  { q: 'Does LuvKush Farms have a swimming pool?', a: 'Yes, LuvKush Farms has 2 swimming pools.' },
  { q: 'How many bedrooms are available?', a: 'The farmhouse has 6 bedrooms, along with 2 cottage houses on the property.' },
  { q: 'Is there parking at LuvKush Farms?', a: 'Yes, there is ample parking space inside the property, and 3 gates for easy entry and exit.' },
  { q: 'Can I book LuvKush Farms for wedding functions?', a: 'Yes, you can enquire about hosting weddings, engagement ceremonies and pre-wedding functions.' },
  { q: 'Can I organise a sangeet ceremony?', a: 'Yes, you can enquire about booking the farmhouse for sangeet celebrations.' },
  { q: 'Is the farmhouse suitable for mehndi and haldi ceremonies?', a: 'Yes, LuvKush Farms welcomes enquiries for mehndi, haldi and other pre-wedding celebrations.' },
  { q: 'Can I book the farmhouse for birthday parties?', a: 'Yes, you can enquire about birthday celebrations for children and adults.' },
  { q: 'Can I book the farmhouse for private parties?', a: 'Yes, enquiries are welcome for private parties, anniversaries, family gatherings and other occasions.' },
  { q: 'Do you accept bookings from Delhi and Greater Noida?', a: 'Yes, LuvKush Farms welcomes enquiries from Noida, Greater Noida, Delhi, Ghaziabad, Faridabad and surrounding NCR locations.' },
  { q: 'How much does it cost to book LuvKush Farms?', a: 'A day party booking is ₹30,000 and a day plus night party or stay is ₹50,000. Call or WhatsApp us to confirm availability for your date.' },
  { q: 'How can I check availability?', a: 'Call or WhatsApp us on +91 88001 93337 with your preferred date, occasion and guest count.' },
];
