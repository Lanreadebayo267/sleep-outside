// src/js/productDetail.mjs
import ProductData from './ProductData.mjs';
import { loadHeaderFooter, getParam } from './utils.mjs';

loadHeaderFooter();

(async function initDetail() {
  try {
    const id = getParam('id');
    if (!id) {
      document.body.innerHTML = '<p class="error">No product id provided.</p>';
      return;
    }

    const dataSource = new ProductData();
    const product = await dataSource.getProductById(id);

    if (!product) {
      document.body.innerHTML = '<p class="error">Product not found.</p>';
      return;
    }

    renderProduct(product);
  } catch (err) {
    console.error('Error loading product detail:', err);
    document.body.innerHTML = '<p class="error">Unable to load product detail.</p>';
  }
})();

function renderProduct(product) {
  let container = document.querySelector('.product-detail-container');
  if (!container) {
    container = document.createElement('main');
    container.className = 'product-detail-container container';
    document.body.insertBefore(container, document.getElementById('site-footer'));
  }

  const title = product?.Name ?? product?.Title ?? 'Product';
  const description = product?.Description ?? product?.description ?? '';
  const price = product?.Price ?? product?.price ?? '';
  const sku = product?.Sku ?? product?.SKU ?? product?.sku ?? '';

  const imageSrc = product?.Images?.PrimaryLarge ?? product?.Images?.PrimaryMedium ?? product?.PrimaryLarge ?? '';

  container.innerHTML = `
    <article class="product-detail">
      <div class="product-detail-image">
        <img src="${escapeAttr(imageSrc)}" alt="${escapeAttr(title)}" onerror="this.onerror=null;this.src='../images/placeholder.png'">
      </div>
      <div class="product-detail-info">
        <h1>${escapeHtml(title)}</h1>
        ${price ? `<p class="product-price">\$${price}</p>` : ''}
        ${sku ? `<p class="product-sku">SKU: ${escapeHtml(sku)}</p>` : ''}
        <div class="product-description">${escapeHtml(description)}</div>
      </div>
    </article>
  `;
}

function escapeHtml(str) {
  if (!str && str !== 0) return '';
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(str) {
  if (!str && str !== 0) return '';
  return String(str).replace(/"/g, '&quot;');
}
