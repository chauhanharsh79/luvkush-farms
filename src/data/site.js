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
};

export const waLink = (text = 'Hi LuvKush Farms, I would like to enquire about booking the farmhouse.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&z=15&output=embed`;
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`;

export const HIGHLIGHTS = [
  { value: '6', unit: 'Bigha', label: 'Private farmhouse', text: 'A spacious property with room for many kinds of private celebrations and events.' },
  { value: '200', unit: 'Guests', label: 'Event capacity', text: 'Room for family gatherings, wedding functions, birthdays and private events.' },
  { value: '6', unit: 'Bedrooms', label: 'Stay on site', text: 'Accommodation for guests and families who want to stay at the property.' },
  { value: '2', unit: 'Pools', label: 'Swimming pools', text: 'Poolside celebrations and leisure time with friends and family.' },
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
  'Engagement / Sagai',
  'Mehndi',
  'Haldi',
  'Sangeet',
  'Birthday Party',
  'Anniversary',
  'Private Party',
  'Family Gathering / Stay',
  'Corporate Event',
  'Other',
];

export const FAQS = [
  { q: 'Where is LuvKush Farms located?', a: 'LuvKush Farms is located at Green Beauty Farms, Sector 135, Noida, Uttar Pradesh.' },
  { q: 'How large is LuvKush Farms?', a: 'LuvKush Farms is spread across approximately 6 bigha.' },
  { q: 'How many guests can the farmhouse accommodate for events?', a: 'The event capacity is up to 200 guests, subject to event arrangements and layout.' },
  { q: 'Does LuvKush Farms have a swimming pool?', a: 'Yes, LuvKush Farms has 2 swimming pools.' },
  { q: 'How many bedrooms are available?', a: 'The farmhouse has 6 bedrooms.' },
  { q: 'Can I book LuvKush Farms for wedding functions?', a: 'Yes, you can enquire about hosting weddings, engagement ceremonies and pre-wedding functions.' },
  { q: 'Can I organise a sangeet ceremony?', a: 'Yes, you can enquire about booking the farmhouse for sangeet celebrations.' },
  { q: 'Is the farmhouse suitable for mehndi and haldi ceremonies?', a: 'Yes, LuvKush Farms welcomes enquiries for mehndi, haldi and other pre-wedding celebrations.' },
  { q: 'Can I book the farmhouse for birthday parties?', a: 'Yes, you can enquire about birthday celebrations for children and adults.' },
  { q: 'Can I book the farmhouse for private parties?', a: 'Yes, enquiries are welcome for private parties, anniversaries, family gatherings and other occasions.' },
  { q: 'Do you accept bookings from Delhi and Greater Noida?', a: 'Yes, LuvKush Farms welcomes enquiries from Noida, Greater Noida, Delhi, Ghaziabad, Faridabad and surrounding NCR locations.' },
  { q: 'How can I check availability?', a: 'Call or WhatsApp us on +91 88001 93337 with your preferred date, occasion and guest count.' },
];
