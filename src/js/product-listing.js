// src/js/product-listing.js
import ProductData from './ProductData.mjs';
import ProductList from './ProductList.mjs';
import { loadHeaderFooter, getParam } from './utils.mjs';

loadHeaderFooter();

(async function initPage() {
  try {
    const category = getParam('category') || 'tents';
    const titleEl = document.querySelector('#page-title');
    if (titleEl) {
      const pretty = category.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      titleEl.textContent = `Top Products: ${pretty}`;
    }

    const dataSource = new ProductData();
    const listElement = document.querySelector('.product-list');

    const myList = new ProductList(category, dataSource, listElement);
    await myList.init();
  } catch (err) {
    console.error('Error initializing product listing page:', err);
    const listElement = document.querySelector('.product-list');
    if (listElement) listElement.innerHTML = '<p class="error">Unable to load products at this time.</p>';
  }
})();
