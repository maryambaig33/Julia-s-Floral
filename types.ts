export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string;
  priceStart: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
  category: string;
}

export interface Review {
  id: number;
  author: string;
  text: string;
  rating: number;
}

export interface AIResponse {
  suggestion: string;
  flowers: string[];
  cardMessage: string;
  colorPalette: string[];
}
