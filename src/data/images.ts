// PROVISORIO: fotos de la plantilla de referencia (maidly.framer.website).
// Reemplazar por fotos propias o con licencia antes de publicar.
export const imageOrigin = 'https://framerusercontent.com';
const src = (file: string) => `${imageOrigin}/images/${file}`;

export const images = {
  hero: src('w8FpdEppJaSNAK7LtE066X9mM.png'),
  final: src('ZrfXOn6lALWl1xEvnIvOEHMnWQI.png'),
};

export const industryImages = {
  pesquera: src('7y4jeQrmCurGKzh6T0ijsaCyTOc.png'),
  forestal: src('4Y1bHRiYwiN8Jf0adlK5Md3ZbGE.webp'),
  alimentaria: src('YcFI8BoywX6UKW6CPnVABFOXcM.png'),
  transporte: src('xZeAnSjP361V0qZGzwYq28BbY.png'),
  educacion: src('An2mXaWMxCYhLovFyEKzroO9c.png'),
  hoteleria: src('5Y0P523iSMjbqInUTRrYcPI.png'),
  talleres: src('meT5cAuS653Np2jwXFoY8r58KA.png'),
};

// Solo estas dos pesan menos en su versión reducida
export const industryMobile: Partial<Record<keyof typeof industryImages, 512>> = { pesquera: 512, hoteleria: 512 };

// Las fotos de producto rotan entre estas hasta tener las reales
export const productImages = [
  src('SJ9zCYLxgY8bOwdpxBudesJk0.png'),
  src('KKCb8yuY3FyPsoI4dRyCnyPmY.png'),
  src('FJLpwu7V2uudTW5Aw60Jxos2Ek.webp'),
  src('WQBU24s4vMZPKws6FP5VexSopus.png'),
  src('7YNDNIHF3LCiiWpLwhJqcyS4.webp'),
  src('hzrzPRZFiSFESIWgRnK4Y1JTChk.png'),
];

export const lineImages = [productImages[0], src('PyuUi8JZj7mzU4v6kv3NefJQJI.png'), src('5QY5ogxhLQIigoebPw8IWyih8E.webp')];
