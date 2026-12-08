import { useState } from 'react';
import { MENU_CATEGORIES, RESTAURANT_LINKS } from '../data/restaurantData';
import { filterMenuCategories } from '../utils/booking';

interface MenuSectionProps {
  onInternalNav: (label: string) => void;
}

const MENU_TABS = [
  { id: 'all', label: 'All Courses' },
  { id: 'starters', label: 'Tandoor & Starters' },
  { id: 'global', label: 'Sizzlers & Continental' },
  { id: 'rice', label: 'Royal Rice & Biryani' },
  { id: 'soups', label: 'Soups, Chaat & Desserts' },
] as const;

export function MenuSection({ onInternalNav }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isFiltering, setIsFiltering] = useState(false);

  const visibleCategories = filterMenuCategories(MENU_CATEGORIES, selectedCategory);

  const handleTabClick = (tabId: string, label: string) => {
    if (tabId === selectedCategory) return;
    onInternalNav(label);
    setIsFiltering(true);
    window.setTimeout(() => {
      setSelectedCategory(tabId);
      setIsFiltering(false);
    }, 180);
  };

  return (
    <section className="section-light dotted-surface menu-section" id="menu">
      <div className="container">
        <div className="section-header-center reveal-up">
          <span className="section-kicker">100% PURE VEGETARIAN GASTRONOMY</span>
          <h2 className="section-title">
            A Taste of <em>Jharokha</em>
          </h2>
          <div className="ornament-divider" aria-hidden="true">
            <span className="line" />
            <span>✦</span>
            <span className="line" />
          </div>
          <p className="section-subtitle">
            Every dish is freshly prepared in our pure-vegetarian kitchen. Ask our stewards for
            custom Jain (no onion, no garlic) variations.
          </p>

          <div className="menu-tabs" role="tablist" aria-label="Menu Categories">
            {MENU_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`menu-tab ${active ? 'active' : ''}`}
                  onClick={() => handleTabClick(tab.id, tab.label)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="menu-grid-container">
          <div
            className={`menu-shimmer-overlay ${isFiltering ? 'active' : ''}`}
            id="menuShimmerOverlay"
            aria-hidden="true"
          >
            <div className="shimmer-pill">
              <span>Curating Courses</span>
            </div>
          </div>

          <div
            className={`menu-columns-grid ${visibleCategories.length === 1 ? 'single-category' : ''} ${
              isFiltering ? 'filtering' : ''
            }`}
            id="menuGrid"
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="menu-category-block revealed"
                data-cat={category.id}
              >
                <h3 className="category-heading">{category.heading}</h3>
                <div className="dotted-menu-list">
                  {category.items.map((dish) => (
                    <div className="menu-row" key={dish.name}>
                      <div className="menu-row-top">
                        <h4 className="dish-name">{dish.name}</h4>
                        <span className="dotted-leader" aria-hidden="true" />
                        <span className="dish-price">{dish.price}</span>
                      </div>
                      <p className="dish-desc">{dish.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="delivery-strip reveal-up" aria-label="Order Online on Zomato and Swiggy">
          <div className="delivery-strip-info">
            <span className="section-kicker delivery-kicker">CRAVING JHAROKHA AT HOME?</span>
            <h3 className="delivery-strip-title">Order Online for Home Delivery</h3>
            <p className="delivery-strip-desc">
              Enjoy our freshly prepared pure-vegetarian specialties delivered hot to your doorstep
              in Burhanpur.
            </p>
          </div>
          <div className="delivery-strip-actions">
            <a
              href={RESTAURANT_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-zomato"
              aria-label="Order Jharokha Fine Dine Restaurant on Zomato"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Order on Zomato</span>
            </a>
            <a
              href={RESTAURANT_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-swiggy"
              aria-label="Order Jharokha Fine Dine Restaurant on Swiggy"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Order on Swiggy</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
