
import { Product, Testimonial } from './types.ts';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ultrasonic AC Comforter',
    category: 'Bed Comforters',
    material: 'Polyester',
    description: 'Premium ultrasonic quilted comforter for year-round comfort. Engineered for durability and temperature regulation.',
    uses: ['Home', 'Hotel'],
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Pure Cotton Deewan Set',
    category: 'Bed Sheets',
    material: 'Cotton',
    description: 'Elegant 8-piece pure cotton set designed for luxury living spaces. Traditional Panipat craftsmanship meets modern aesthetics.',
    uses: ['Home'],
    imageUrl: 'https://images.unsplash.com/photo-1629949009765-40f33d4f4095?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Stripe King Bed Sheet',
    category: 'King Size Bed Sheets',
    material: 'Cotton',
    description: 'Luxurious striped patterns with high thread count for a hotel-like feel. Fade-resistant and wrinkle-free.',
    uses: ['Hotel', 'Home'],
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Velvet Texture Designer Curtain',
    category: 'Designer Curtains',
    material: 'Velvet',
    description: 'Heavy-duty velvet curtains providing thermal insulation and complete privacy for modern interiors.',
    uses: ['Home', 'Commercial'],
    imageUrl: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Classic Jute Sofa Fabric',
    category: 'Sofa Fabric',
    material: 'Jute',
    description: 'Authentic jute blend upholstery fabric. High martindale rating for heavy commercial and domestic use.',
    uses: ['Commercial', 'Home'],
    imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Medical Grade Bed Linen',
    category: 'Bed Sheets',
    material: 'Polyester',
    description: 'Antibacterial and highly durable linens specifically designed for hospital environments.',
    uses: ['Hospital'],
    imageUrl: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    name: 'Super Soft Flannel Blanket',
    category: 'Bed Sheets',
    material: 'Flannel',
    description: 'Ultra-soft brushed flannel for maximum warmth and comfort during peak winter seasons.',
    uses: ['Home'],
    imageUrl: 'https://images.unsplash.com/photo-1445510861639-5651173bc5d5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    name: 'Modern Quilted Sofa Fabric',
    category: 'Sofa Fabric',
    material: 'Polyester',
    description: 'Quilted upholstery fabric with a sophisticated grey finish. Perfect for luxury sofa manufacturing.',
    uses: ['Home', 'Commercial'],
    imageUrl: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Payal Agarwal',
    location: 'Surat, Gujarat',
    product: '5D Bedsheets',
    quote: "Excellent quality 5D bedsheets, though delivery took a bit longer. Highly recommend for bulk orders.",
    rating: 4
  },
  {
    id: '2',
    name: 'Manoj Harsukhrai Thakker',
    location: 'Mumbai, Maharashtra',
    product: 'Bed Comforters',
    quote: "The comforters are top-notch. Great response from Jatin and quality service throughout the process.",
    rating: 5
  },
  {
    id: '3',
    name: 'Vikram S.',
    location: 'Karur, Tamil Nadu',
    product: 'Stripe Cotton Sheets',
    quote: "Reliable supplier for hotel linens. The stripe cotton sheets are world-class.",
    rating: 5
  }
];
