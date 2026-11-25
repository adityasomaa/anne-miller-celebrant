// Single source of truth for the business: used by the homepage and the receptionist.
// Sourced from annemillercelebrant.com.au (Wedding Ceremonies, Elopements, The Little Ceremony Co,
// Celebrations, About, Contact, FAQ) and Google Maps (193 reviews, 5.0), Nov 2026.

export const shop = {
  name: "Anne Miller Marriage Celebrant",
  short: "Anne Miller",
  area: "Mount Lawley, Perth",
  phoneDisplay: "0407 982 265",
  phone: "61407982265",
  email: "info@annemillercelebrant.com.au",
  instagram: "https://www.instagram.com/annemillercelebrant",
  facebook: "https://www.facebook.com/AnneMillerCelebrant",
  tiktok: "https://www.tiktok.com/@annemillercelebrant",
  website: "https://www.annemillercelebrant.com.au",
  rating: 5.0,
  reviewCount: 193,
  couples: "1,000+",
  officeHours: "Monday to Friday 8:30 am to 4:30 pm, Saturday 9 am to 1 pm, Sunday closed. Meetings by appointment.",
};

export const awards = [
  "Winner, WA Wedding Industry Awards 2024",
  "Winner, WA Wedding Industry Awards 2025",
  "Winner, Australian Wedding Industry Awards 2025",
  "Highly Commended, WA Wedding Industry Awards 2026",
];

export type Group = "Weddings" | "Elopements" | "The Little Ceremony Co" | "Celebrations";

export type Ceremony = {
  id: string;
  name: string;
  group: Group;
  /** What the website shows, e.g. "$1,499" or "From $495". */
  price: string;
  length: string;
  /** Legal marriages need the Notice of Intended Marriage lodged at least a month before. */
  legal: boolean;
  /** Guests on top of the couple; undefined = no limit. */
  maxGuests?: number;
  /** Days of the week it runs (0 = Sunday); undefined = any day. */
  days?: number[];
  /** Deposit that secures the date; undefined = Anne confirms. */
  deposit?: number;
  where: string;
  short: string;
  includes: string[];
};

export const ceremonies: Ceremony[] = [
  {
    id: "luxe",
    name: "Luxe Wedding",
    group: "Weddings",
    price: "$1,499",
    length: "20–30 minutes",
    legal: true,
    deposit: 300,
    where: "Your venue, within 50 km of the Perth CBD",
    short: "Everything taken care of, from the first meeting to the rehearsal and the day itself.",
    includes: [
      "Video or in-person meeting to lodge your NOIM and plan the day",
      "Planning and guidance from start to finish",
      "A personalised ceremony written for you, and vow writing help",
      "Onsite rehearsal the week before",
      "PA, microphone and ceremony music",
      "Early arrival and supplier liaison",
      "Keepsake vow cards and a commemorative certificate",
      "No guest limit",
    ],
  },
  {
    id: "rings",
    name: "Rings & Vows Wedding",
    group: "Weddings",
    price: "$1,195",
    length: "15 minutes",
    legal: true,
    deposit: 300,
    where: "Your venue, within 50 km of the Perth CBD",
    short: "Short and sweet, still personal: a welcome, your vows and rings, and you're married.",
    includes: [
      "Video meeting to lodge your NOIM (day, evening and weekend times)",
      "All the legal paperwork",
      "Sound system with microphone",
      "Keepsake vow cards and a commemorative certificate",
      "No guest limit",
    ],
  },
  {
    id: "sweet",
    name: "Sweet Ceremony",
    group: "Weddings",
    price: "From $495",
    length: "10 minutes",
    legal: true,
    maxGuests: 4,
    deposit: 195,
    where: "Anne's home in Mount Lawley",
    short: "Just say \"we do\": legally married without the registry queue, $495 weekdays or $550 weekends.",
    includes: [
      "Video meeting to lodge your NOIM",
      "All the legal paperwork",
      "A 10-minute legal ceremony and signing",
      "Up to 4 guests, two of them your witnesses",
      "Option to exchange your own vows and rings",
      "Commemorative certificate on the day",
    ],
  },
  {
    id: "just-us",
    name: "Just Us Elopement",
    group: "Elopements",
    price: "$900",
    length: "About 15 minutes",
    legal: true,
    maxGuests: 2,
    deposit: 300,
    where: "A location of your choice, within 50 km of the Perth CBD",
    short: "Intimate and personal: your story, your vows and rings, and two people as your witnesses.",
    includes: [
      "Ceremony at a location you choose",
      "All the legal paperwork",
      "Two adult guests as your witnesses (Anne can bring them, $50 each)",
      "Keepsake vow cards and a commemorative certificate",
    ],
  },
  {
    id: "dream-day",
    name: "Dream Day Elopement",
    group: "Elopements",
    price: "Quote",
    length: "Your choice",
    legal: true,
    maxGuests: 20,
    deposit: 300,
    where: "A location of your choice",
    short: "An intimate day with all the trimmings: Anne brings in photographer, florist, cake, hair and make-up.",
    includes: ["A 'pick and choose' quote from trusted Perth suppliers", "Up to 20 adult guests including your witnesses", "All the legal paperwork"],
  },
  {
    id: "tiny",
    name: "The Tiny Affair",
    group: "The Little Ceremony Co",
    price: "$2,399",
    length: "15 minutes",
    legal: true,
    maxGuests: 10,
    days: [0, 1, 2, 3, 4, 5],
    where: "Your location, within 30 km of the Perth CBD",
    short: "Styled, legally married and photographed: a 'just us' moment for up to 10 guests, Sunday to Friday.",
    includes: ["Personalised ceremony and legal paperwork", "Plinths or love nest with silk florals", "Signing table and 10 chairs", "1 hour of photography and an online gallery"],
  },
  {
    id: "little",
    name: "The Little Affair",
    group: "The Little Ceremony Co",
    price: "$2,699",
    length: "15–20 minutes",
    legal: true,
    where: "Your location, within 30 km of the Perth CBD",
    short: "A beautifully styled ceremony with arbour, 24 chairs and sound, any day, no guest limit.",
    includes: ["Personalised ceremony and legal paperwork", "Arbour, plinths or love nest with silk florals", "Signing table, 24 chairs, sign and easel", "Sound system and song coordination"],
  },
  {
    id: "ultimate",
    name: "The Ultimate Affair",
    group: "The Little Ceremony Co",
    price: "$3,499",
    length: "20–30 minutes",
    legal: true,
    where: "Your location, within 30 km of the Perth CBD",
    short: "Everything styled and captured: aisle decor, music before and after, and an hour of photography.",
    includes: ["Bespoke ceremony and legal paperwork", "Arbour, aisle decor and silk florals", "Signing table, 24 chairs, sign and easel", "Pre and post ceremony music", "1 hour of photography and an online gallery"],
  },
  {
    id: "renewal",
    name: "We Do Again Vow Renewal",
    group: "Celebrations",
    price: "$799",
    length: "Your choice",
    legal: false,
    where: "Your location, within 50 km of the Perth CBD",
    short: "Married 5 years or 50: say \"I'd choose you all over again\" with personal vows and rings.",
    includes: ["A ceremony about your journey together", "Sound system if needed", "Keepsake vow cards and certificate", "No guest limit"],
  },
  {
    id: "naming",
    name: "Baby Naming Ceremony",
    group: "Celebrations",
    price: "$450",
    length: "Your choice",
    legal: false,
    where: "Your location, within 50 km of the Perth CBD",
    short: "Oo! Baby Baby! Welcome your little one with family and friends around you.",
    includes: ["A ceremony that captures your child", "Ideas to include family and friends", "Keepsake naming certificate"],
  },
];

export const ceremonyNames = ceremonies.map((c) => c.name);
export const ceremonyByName = (name: string) => ceremonies.find((c) => c.name === name);
export const groups: Group[] = ["Weddings", "Elopements", "The Little Ceremony Co", "Celebrations"];

export type Slot = "morning" | "afternoon";
// Anne plans her travel so she arrives 30 minutes early, so one ceremony per part of the day.
export const slotLabel: Record<Slot, string> = { morning: "Morning", afternoon: "Afternoon" };
export const slotText: Record<Slot, string> = { morning: "a ceremony starting before 1 pm", afternoon: "a ceremony from 1 pm, sunset included" };

export const extras = [
  "Anne provides a witness: $50 each",
  "Fiancé/fiancée visa letter: $25",
  "Sweet Ceremony at your location within 30 km instead of Anne's home: $700 inc GST",
  "Travel beyond 50 km of the Perth CBD: quoted",
  "Certified marriage certificate from BDM WA: $58, applied for after the wedding",
];

export const freeSpots = [
  "Dryandra Lookout, Kings Park",
  "John Oldham Park, Perth",
  "Hyde Park, Highgate",
  "Sir James Mitchell Park, South Perth",
  "Round House, Fremantle",
  "Riverside Gardens Rotunda, Bayswater",
  "Applecross Jetty",
  "Queens Gardens, East Perth",
  "Harold Boas Gardens, West Perth",
  "Bells Rapids, Brigadoon",
];

export const faqs = [
  { q: "How soon can we get married?", a: "One month after lodging your Notice of Intended Marriage (NOIM). If you need to marry sooner, Anne explains what's needed." },
  { q: "What do we need to bring?", a: "A birth certificate plus a passport, licence or WA photo card, or just a passport. If either of you was married before, the divorce or death certificate. Scanned copies are fine." },
  { q: "Do we need witnesses?", a: "Yes, two people aged 18 or over who understand English. Anne can provide them for $50 each." },
  { q: "When should we book?", a: "As early as you can: October, November and January to April are the busiest months, and celebrants are booked one to two years ahead." },
  { q: "Can we move our date?", a: "Anne moves your ceremony if she's free on the new date. If not, she transfers your NOIM to your new celebrant. The $300 legal fee isn't refundable." },
  { q: "Are you inclusive of all couples?", a: "Absolutely. Anne has married LGBTQI+ couples and supports every kind of love." },
];

export const promises = [
  { title: "1,000+ couples married", text: "Ten years of weddings means Anne knows what works, and stays calm when something doesn't go to plan." },
  { title: "Your story, not a script", text: "A questionnaire and a proper chat, so your ceremony sounds like you: your jokes, your story, your vows." },
  { title: "Legalities handled", text: "NOIM lodged online, every document checked and your marriage registered with BDM WA afterwards." },
  { title: "Secure your date for $300", text: "Nothing else to pay until one month before the wedding ($195 for a Sweet Ceremony)." },
];

export const reviews = [
  {
    name: "Benz & Reuben",
    tag: "Wedding, November 2026",
    text: "You wrote and delivered that speech beautifully. You were organised, really listened to our questions, wrangled a wedding party of 15 with ease, and gave us great advice throughout.",
  },
  {
    name: "Juma & Nyota",
    tag: "Wedding",
    text: "Emails, FaceTime, face to face meeting and even text messages, Anne was always there and responding within minutes. She spent time knowing us and it showed in the ceremony script.",
  },
  {
    name: "Tshering",
    tag: "Ceremony at Anne's venue",
    text: "As more private, introverted people, having access to her venue as part of the package was the ultimate selling point. Intimate, beautiful, and exactly what we wanted.",
  },
  {
    name: "Holly & Isaac",
    tag: "Wedding",
    text: "With her questionnaire she made a ceremony that worked for us. It was as if she had known us for years: our jokes, our stories, it was personal to us.",
  },
];

export const telLink = `tel:+${shop.phone}`;
export const smsLink = (text?: string) => `sms:+${shop.phone}${text ? `?&body=${encodeURIComponent(text)}` : ""}`;
export const mailLink = (subject?: string) => `mailto:${shop.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
