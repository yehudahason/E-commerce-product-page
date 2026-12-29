import { useState } from 'react';
import { nextImage, product } from '../product';
import { Icon } from './Icon';
import { Modal } from './Modal';

type SelectionProps = { selected: number; onSelect: (index: number) => void };

function Thumbnails({ selected, onSelect }: SelectionProps) {
  return (
    <div className="thumbnails grid grid-cols-4" role="group" aria-label="Choose product image">
      {product.images.map((image, index) => (
        <button type="button" key={image.src} className="thumbnail" aria-pressed={index === selected}
          aria-label={`View image ${index + 1}: ${image.alt}`} onClick={() => onSelect(index)}>
          <img src={image.thumbnail} alt="" width="88" height="88" />
        </button>
      ))}
    </div>
  );
}

function Arrows({ selected, onSelect }: SelectionProps) {
  return <>
    <button type="button" className="gallery-arrow previous" aria-label="Previous image" onClick={() => onSelect(nextImage(selected, -1))}>
      <Icon name="previous" />
    </button>
    <button type="button" className="gallery-arrow next" aria-label="Next image" onClick={() => onSelect(nextImage(selected, 1))}>
      <Icon name="next" />
    </button>
  </>;
}

function Lightbox({ initial, onDismiss }: { initial: number; onDismiss: () => void }) {
  const [selected, setSelected] = useState(initial);
  const photo = product.images[selected]!;
  return (
    <Modal label="Product image gallery" className="lightbox" onDismiss={onDismiss}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          setSelected((index) => nextImage(index, event.key === 'ArrowLeft' ? -1 : 1));
        }
      }}>
      <div className="lightbox-content">
        <button type="button" className="lightbox-close icon-button" aria-label="Close gallery" data-initial-focus onClick={onDismiss}><Icon name="close" /></button>
        <div className="relative">
          <img className="lightbox-image" src={photo.src} alt={photo.alt} width="550" height="550" />
          <Arrows selected={selected} onSelect={setSelected} />
        </div>
        <Thumbnails selected={selected} onSelect={setSelected} />
        <p className="sr-only" role="status">Image {selected + 1} of {product.images.length}: {photo.alt}</p>
      </div>
    </Modal>
  );
}

export function Gallery() {
  const [selected, setSelected] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const photo = product.images[selected]!;
  return (
    <section className="gallery min-w-0" aria-label="Product photos">
      <div className="gallery-stage relative">
        <button className="hero-image-button" type="button" aria-haspopup="dialog" aria-label={`Enlarge image ${selected + 1}: ${photo.alt}`} onClick={() => setLightboxOpen(true)}>
          <img className="hero-image" src={photo.src} alt="" width="445" height="445" fetchPriority="high" />
        </button>
        <div className="mobile-arrows"><Arrows selected={selected} onSelect={setSelected} /></div>
      </div>
      <Thumbnails selected={selected} onSelect={setSelected} />
      <p className="sr-only" role="status">Image {selected + 1} of {product.images.length}: {photo.alt}</p>
      {lightboxOpen && <Lightbox initial={selected} onDismiss={() => setLightboxOpen(false)} />}
    </section>
  );
}
