export type Product = {
  id: number;
  sku: string;
  name: string;
  slug: string;
  price: number;
  image: string;     // url o ruta local
  brand?: string;
  short?: string;    // descripción corta
};

export const PRODUCTS: Product[] = [
  {
    id: 1, sku: "H-001", name: "Martillo Carpintero",
    slug: "martillo-carpintero", price: 8.5,
    image: "https://picsum.photos/seed/hammer/600/400",
    brand: "TRAMONTINA", short: "Martillo de acero con mango ergonómico."
  },
  {
    id: 2, sku: "D-012", name: "Taladro Percutor 600W",
    slug: "taladro-percutor-600w", price: 59.9,
    image: "https://picsum.photos/seed/drill/600/400",
    brand: "BOSCH", short: "Taladro percutor para uso doméstico."
  },
  {
    id: 3, sku: "E-101", name: "Cable 2x1.5 mm",
    slug: "cable-2x15", price: 15.9,
    image: "https://picsum.photos/seed/cable/600/400",
    brand: "INDUSTRIAL", short: "Rollo 50 m — uso eléctrico."
  },
  {
    id: 4, sku: "P-220", name: "Pintura Látex 4L",
    slug: "pintura-latex-4l", price: 32.0,
    image: "https://picsum.photos/seed/paint/600/400",
    brand: "SHERWIN", short: "Interior/exterior, acabado mate."
  },
];
