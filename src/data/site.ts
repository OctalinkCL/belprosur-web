import { copy, industries, products, type IndustrySlug } from './copy';
import { productImages } from './images';

// Datos provisorios: NO publicar hasta reemplazarlos por los reales de BelproSur.
export const contact = {
  whatsapp: '56900000000',
  phone: '+56 9 0000 0000',
  email: 'contacto@belprosur.cl',
  address: 'Dirección placeholder 123, Región',
};

export const whatsappUrl = (message: string = copy.whatsapp.general) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;

/** Reemplaza {industria} y {producto} en un texto */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);

export const industryUrl = (slug: IndustrySlug) => `/industrias/${slug}`;

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Industrias', href: '/#industrias', children: industries.map(({ short, slug }) => ({ label: short, href: industryUrl(slug) })) },
  { label: 'Productos', href: '/#productos' },
  { label: 'Preguntas', href: '/#preguntas' },
];

/** Cada producto con su foto y sus industrias */
export const catalog = products.map((product, i) => ({
  ...product,
  // Provisorio: reparto que no repite foto dentro de una misma industria
  image: productImages[(i * 2 + Math.floor(i / 3)) % productImages.length],
  slugs: Object.keys(product.uses) as IndustrySlug[],
}));

export type Product = (typeof catalog)[number];
