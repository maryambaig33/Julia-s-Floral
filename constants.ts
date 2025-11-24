import { ServiceItem, GalleryImage, Review } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Daily Blooms",
    description: "Fresh, seasonal arrangements delivered to your door. Perfect for brightening a home or office.",
    image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&q=80&w=800",
    priceStart: "$65"
  },
  {
    id: 2,
    title: "Wedding Design",
    description: "Bespoke floral artistry for your special day. From bouquets to full venue installations.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&q=80&w=800",
    priceStart: "Consultation"
  },
  {
    id: 3,
    title: "Sympathy & Tribute",
    description: "Expressing heartfelt condolences through the gentle language of flowers.",
    image: "https://images.unsplash.com/photo-1596567170845-a45e777f9cb8?auto=format&fit=crop&q=80&w=800",
    priceStart: "$85"
  },
  {
    id: 4,
    title: "Workshops",
    description: "Learn the art of floral design in our intimate studio classes. Seasonal topics available.",
    image: "https://images.unsplash.com/photo-1582794543139-8ac92a9ab4d9?auto=format&fit=crop&q=80&w=800",
    priceStart: "$120"
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&q=80&w=600", alt: "Vintage Rose Bouquet", category: "Wedding" },
  { id: 2, url: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=600", alt: "Wildflower Centerpiece", category: "Events" },
  { id: 3, url: "https://images.unsplash.com/photo-1563241527-300427c97596?auto=format&fit=crop&q=80&w=600", alt: "Dried Flower Arrangement", category: "Home" },
  { id: 4, url: "https://images.unsplash.com/photo-1588095210434-3882f0bc8351?auto=format&fit=crop&q=80&w=600", alt: "Pink Peonies", category: "Wedding" },
  { id: 5, url: "https://images.unsplash.com/photo-1603619597792-74d32049e67d?auto=format&fit=crop&q=80&w=600", alt: "Eucalyptus and White Roses", category: "Events" },
  { id: 6, url: "https://images.unsplash.com/photo-1464695110811-dcf3903dc2f4?auto=format&fit=crop&q=80&w=600", alt: "Spring Tulips", category: "Home" },
];

export const REVIEWS: Review[] = [
  { id: 1, author: "Sarah Jenkins", text: "Absolutely breathtaking arrangements. They captured the vintage aesthetic I wanted perfectly.", rating: 5 },
  { id: 2, author: "Michael & Thomas", text: "The team went above and beyond for our wedding. The flowers were the talk of the night.", rating: 5 },
  { id: 3, author: "Eleanor Rigby", text: "A truly magical shop. The AI suggestion tool helped me write the perfect card for my mother.", rating: 5 },
];
