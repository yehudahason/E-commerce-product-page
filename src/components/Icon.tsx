import type { ReactNode } from 'react';

type Name = 'cart' | 'menu' | 'close' | 'delete' | 'minus' | 'plus' | 'previous' | 'next';
const icons: Record<Name, { box: string; graphic: ReactNode }> = {
  cart: { box: '0 0 22 20', graphic: <path fill="currentColor" d="M20.925 3.641H3.863L3.61.816A.896.896 0 0 0 2.717 0H.897a.896.896 0 1 0 0 1.792h1l1.031 11.483c.073.828.52 1.726 1.291 2.336C2.83 17.385 4.099 20 6.359 20c1.875 0 3.197-1.87 2.554-3.642h4.905c-.642 1.77.677 3.642 2.555 3.642a2.72 2.72 0 0 0 2.717-2.717 2.72 2.72 0 0 0-2.717-2.717H6.365c-.681 0-1.274-.41-1.53-1.009l14.321-.842a.896.896 0 0 0 .817-.677l1.821-7.283a.897.897 0 0 0-.87-1.114ZM6.358 18.208a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm10.015 0a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm2.021-7.243-13.8.81-.57-6.341h15.753l-1.383 5.53Z" /> },
  menu: { box: '0 0 16 15', graphic: <path fill="currentColor" d="M0 0h16v3H0zM0 6h16v3H0zM0 12h16v3H0z" /> },
  close: { box: '0 0 14 15', graphic: <path fill="currentColor" d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.598L.282 12.096 4.879 7.5.282 2.904 2.404.782 7 5.379z" /> },
  delete: { box: '0 0 16 18', graphic: <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" d="M2 4h12M6 4V2h4v2m3 0-1 12H4L3 4m3 3v6m4-6v6" /> },
  minus: { box: '0 0 12 12', graphic: <path stroke="currentColor" strokeWidth="3" strokeLinecap="round" d="M1.5 6h9" /> },
  plus: { box: '0 0 12 12', graphic: <path stroke="currentColor" strokeWidth="3" strokeLinecap="round" d="M1.5 6h9M6 1.5v9" /> },
  previous: { box: '0 0 12 18', graphic: <path stroke="currentColor" strokeWidth="3" fill="none" d="m11 1-8 8 8 8" /> },
  next: { box: '0 0 12 18', graphic: <path stroke="currentColor" strokeWidth="3" fill="none" d="m1 1 8 8-8 8" /> },
};

export function Icon({ name, className }: { name: Name; className?: string }) {
  const { box, graphic } = icons[name];
  return <svg className={className} viewBox={box} aria-hidden="true" focusable="false">{graphic}</svg>;
}
