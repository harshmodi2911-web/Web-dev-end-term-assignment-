import { MENU_CATEGORIES } from './data.js';
import { filterMenuCategories } from './booking.js';

export function initMenuSection({ onInternalNav }) {
  const menuGrid = document.getElementById('menuGrid');
  const shimmerOverlay = document.getElementById('menuShimmerOverlay');
  const tabs = Array.from(document.querySelectorAll('.menu-tab'));

  if (!menuGrid || tabs.length === 0) return;

  let selectedCategory = 'all';
  let isFiltering = false;

  function renderCategories(categoryId) {
    const visible = filterMenuCategories(MENU_CATEGORIES, categoryId);
    menuGrid.classList.toggle('single-category', visible.length === 1);

    menuGrid.innerHTML = visible
      .map(
        (category) => `
      <div class="menu-category-block revealed" data-cat="${category.id}">
        <h3 class="category-heading">${category.heading}</h3>
        <div class="dotted-menu-list">
          ${category.items
            .map(
              (dish) => `
            <div class="menu-row">
              <div class="menu-row-top">
                <h4 class="dish-name">${dish.name}</h4>
                <span class="dotted-leader" aria-hidden="true"></span>
                <span class="dish-price">${dish.price}</span>
              </div>
              <p class="dish-desc">${dish.description}</p>
            </div>
          `,
            )
            .join('')}
        </div>
      </div>
    `,
      )
      .join('');
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tabId = tab.getAttribute('data-tab') || 'all';
      const label = tab.textContent.trim();
      if (tabId === selectedCategory || isFiltering) return;

      onInternalNav(label);
      isFiltering = true;
      shimmerOverlay?.classList.add('active');
      menuGrid.classList.add('filtering');

      tabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      window.setTimeout(() => {
        selectedCategory = tabId;
        renderCategories(tabId);
        shimmerOverlay?.classList.remove('active');
        menuGrid.classList.remove('filtering');
        isFiltering = false;
      }, 180);
    });
  });

  renderCategories(selectedCategory);
}
