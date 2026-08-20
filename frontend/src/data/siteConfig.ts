import { SiteConfig } from '../types';

export const siteConfig: SiteConfig & { 
  logo: string; 
  tamilName: string; 
  motto: string;
  coordinates: { lat: number; lng: number };
  openLibreMapUrl: string;
} = {
  name: "SUWAITHAM",
  tamilName: "சுவைதம்",
  tagline: "Café & Bakery",
  motto: "Good Food. Great Vibes. A Taste of Tamil Nadu.",
  subTagline: "The beloved food culture of Tamil Nadu — authentic brass davara filter coffee, 4 PM sizzling bajjis, slow-fermented tiffin, and oven-fresh bakery puffs in a warm contemporary sanctuary.",
  heritageText: "Rooted in the timeless warmth of Tamil Nadu's tea stalls, traditional corner bakeries, and tiffin houses — elevated for the modern connoisseur.",
  logo: "/images/suwaitham-logo.png",
  
  address: {
    street: "Dr. V.P.R. Nagar, Manimangalam Road, Varadharajapuram",
    area: "Tambaram",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "601 301",
    full: "Dhanalakshmi College of Engineering, Manimangalam Road, Tambaram, Chennai, Tamil Nadu 601 301"
  },

  coordinates: {
    lat: 12.9056,
    lng: 80.0528
  },
  
  phone: "+91 44 2717 8300",
  email: "vanakkam@suwaitham.com",
  
  whatsapp: {
    number: "919840998811",
    display: "+91 98409 98811",
    defaultMessage: "Vanakkam Suwaitham Cafe (DCE Tambaram)! I would like to reserve a table / order fresh bakery puffs & hot filter coffee."
  },
  
  hours: {
    morningTiffin: "Morning Tiffin & Kaapi: 6:30 AM – 11:30 AM",
    bakeryAndSnacks: "Oven-Fresh Bakery & Puffs: 10:00 AM – 10:30 PM",
    eveningTea: "4 PM Hot Bajji & Chai Hour: 3:30 PM – 7:30 PM",
    weekend: "Saturday – Sunday: 6:30 AM – 11:00 PM"
  },
  
  socials: {
    instagram: "https://instagram.com/suwaithamcafe",
    facebook: "https://facebook.com/suwaithamcafe",
    twitter: "https://twitter.com/suwaithamcafe"
  },
  
  openLibreMapUrl: "https://www.openstreetmap.org/?mlat=12.9056&mlon=80.0528#map=16/12.9056/80.0528",
  mapsUrl: "https://maps.google.com/?q=Dhanalakshmi+College+of+Engineering+Tambaram+Chennai+601301",
  heroImage: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1920&q=85",
  storyImage: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=85"
};
