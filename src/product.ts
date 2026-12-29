export const product = {
  name: 'Fall Limited Edition Sneakers',
  company: 'Sneaker Company',
  description: 'These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.',
  priceCents: 12500,
  originalPriceCents: 25000,
  images: [
    'Two beige and white sneakers on an orange background',
    'Pair of sneakers arranged on smooth stones',
    'Sneaker resting on two stones',
    'Side view of a sneaker resting on white stones',
  ].map((alt, index) => ({
    alt,
    src: asset(`image-product-${index + 1}.jpg`),
    thumbnail: asset(`image-product-${index + 1}-thumbnail.jpg`),
  })),
};

export function asset(file: string) {
  return `${import.meta.env.BASE_URL}images/${file}`;
}

export const maxQuantity = 99;

export function clampQuantity(quantity: number) {
  return Math.max(0, Math.min(maxQuantity, Math.trunc(quantity)));
}

export function nextImage(index: number, direction: -1 | 1) {
  return (index + direction + product.images.length) % product.images.length;
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
