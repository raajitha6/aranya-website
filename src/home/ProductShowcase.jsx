import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { products, whatsappLink } from './content';
import styles from './home.module.css';

const count = products.length;

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const gesture = useRef(null);
  const dragged = useRef(false);
  const product = products[active];
  const enquiry = whatsappLink(`Hello Aranya, I’d like to know more about ${product.name}.`);
  const move = (step) => setActive((index) => (index + step + count) % count);

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function endGesture(event) {
    const start = gesture.current;
    gesture.current = null;
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    dragged.current = true;
    move(dx < 0 ? 1 : -1);
  }

  return (
    <section id="products" data-chapter className={styles.products} aria-labelledby="products-title">
      <header className={styles.productsHeading}>
        <p className={styles.eyebrow}>Our Products</p>
        <h2 id="products-title">Different goodness.<br /><em>One Aranya.</em></h2>
      </header>
      <div className={styles.gallery} role="group" aria-roledescription="carousel" aria-label="Aranya products" onKeyDown={handleKeys}>
        <div className={styles.galleryStage} onPointerDown={(event) => {
          dragged.current = false;
          if (event.isPrimary && event.button === 0) gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        }} onPointerUp={endGesture} onPointerCancel={() => { gesture.current = null; }}
          onClickCapture={(event) => {
            if (dragged.current && event.detail !== 0) { event.stopPropagation(); dragged.current = false; }
          }}>
          {products.map((item, index) => {
            const offset = ((index - active + 1 + count) % count) - 1;
            return <button key={item.name} className={styles.productTile} type="button" data-offset={offset}
              tabIndex={offset === 2 ? -1 : 0} aria-hidden={offset === 2 || undefined}
              aria-label={`Show ${item.name}`} aria-pressed={index === active} onClick={() => setActive(index)}>
              <img src={`/home/${item.image}.webp`} alt={item.alt} width="480" height="720" loading="lazy" draggable="false" />
            </button>;
          })}
        </div>
        <button className={`${styles.galleryArrow} ${styles.galleryPrev}`} type="button" onClick={() => move(-1)} aria-label="Previous product"><ArrowLeft size={20} aria-hidden="true" /></button>
        <button className={`${styles.galleryArrow} ${styles.galleryNext}`} type="button" onClick={() => move(1)} aria-label="Next product"><ArrowRight size={20} aria-hidden="true" /></button>
        <div className={styles.galleryCaption} aria-live="polite" aria-atomic="true">
          <h3>{product.name}</h3><p>{product.description}</p>
        </div>
        <div className={styles.galleryDots} role="group" aria-label="Select product">
          {products.map((item, index) => <button key={item.name} type="button" aria-label={`View ${item.name}`} aria-pressed={index === active} onClick={() => setActive(index)} />)}
        </div>
        <div className={styles.galleryLinks}>
          {product.href && <a href={product.href}>Product details <ArrowRight size={16} aria-hidden="true" /></a>}
          <a href={enquiry || '#ordering'}><MessageCircle size={18} aria-hidden="true" /> WhatsApp enquiry</a>
        </div>
      </div>
    </section>
  );
}
