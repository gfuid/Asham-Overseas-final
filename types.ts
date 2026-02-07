
export type ProductUse = 'Home' | 'Hotel' | 'Hospital' | 'Commercial';
export type Material = 'Polyester' | 'Cotton' | 'Velvet' | 'Jute' | 'Flannel';

export interface Product {
  id: string;
  name: string;
  category: string;
  material: Material;
  description: string;
  uses: ProductUse[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  product: string;
  quote: string;
  rating: number;
}
