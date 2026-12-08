import { GALLERY_ITEMS, RESTAURANT_LINKS, type GalleryItem } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onSelectImage: (item: GalleryItem, triggerElement: HTMLButtonElement) => void;
}

export function GallerySection({ onSelectImage }: GallerySectionProps) {
  return (
    <section className="section-dark gallery-section" id="gallery">
      <div className="container">
        <div className="gallery-header reveal-up">
          <div>
            <span className="section-kicker gold-kicker">VISUAL CHRONICLES</span>
            <h2 className="section-title light-title">
              Our <em>Gallery</em>
            </h2>
          </div>
          <div>
            <p className="gallery-intro">
              Step inside our warm evening dining room, breezy rooftop terrace, and grand banquet
              celebrations in Burhanpur.
            </p>
            <a
              href={RESTAURANT_LINKS.googleMapsShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm gallery-maps-btn"
            >
              View Photos on Google Maps ↗
            </a>
          </div>
        </div>

        <div className="gallery-masonry">
          {GALLERY_ITEMS.map((item) => {
            const spanClass =
              item.layoutClass === 'tall'
                ? 'item-tall'
                : item.layoutClass === 'wide'
                  ? 'item-wide'
                  : '';

            return (
              <button
                key={item.id}
                type="button"
                className={`gallery-item ${spanClass}`}
                aria-label={`Open gallery image: ${item.caption}`}
                onClick={(e) => onSelectImage(item, e.currentTarget)}
              >
                <figure className="gallery-figure">
                  <ResilientImage src={item.image} alt={item.alt} loading="lazy" />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
