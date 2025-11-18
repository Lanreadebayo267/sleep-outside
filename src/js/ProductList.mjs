// src/js/ProductList.mjs
export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    if (!this.listElement) {
      console.warn('No list element found to render products');
      return;
    }
    this.listElement.innerHTML = '<p class="loading">Loading products...</p>';

    try {
      const products = await this.dataSource.getData(this.category);
      this.renderList(products);
    } catch (err) {
      console.error('Failed to get product data:', err);
      this.listElement.innerHTML = '<p class="error">Unable to load products.</p>';
    }
  }

  renderList(products) {
    if (!products || products.length === 0) {
      this.listElement.innerHTML = '<p class="empty">No products found for this category.</p>';
      return;
    }

    const frag = document.createDocumentFragment();

    products.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card';

      const id = product?.ProductId ?? product?.Id ?? product?.id ?? product?.productid ?? '';

      const imgSrc = product?.Images?.PrimaryMedium ?? product?.PrimaryMedium ?? product?.image ?? '';

      const title = product?.Name ?? product?.Title ?? product?.name ?? 'Untitled Product';

      const price = product?.Price ?? product?.price ?? product?.ListPrice ?? '';

      card.innerHTML = `
        <a class="product-link" href="../product/index.html?id=${encodeURIComponent(id)}" aria-label="View ${escapeHtml(title)}">
          <div class="product-image-wrap">
            <img class="product-image" src="${escapeAttr(imgSrc)}" alt="${escapeAttr(title)}" onerror="this.onerror=null;this.src='../images/placeholder.png'">
          </div>
          <div class="product-meta">
            <h3 class="product-title">${escapeHtml(title)}</h3>
            ${price ? `<p class="product-price">\$${price}</p>` : ''}
          </div>
        </a>
      `;

      frag.appendChild(card);
    });

    this.listElement.innerHTML = '';
    this.listElement.appendChild(frag);
  }
}

function escapeHtml(str) {
  if (!str && str !== 0) return '';
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(str) {
  if (!str && str !== 0) return '';
  return String(str).replace(/"/g, '&quot;');
}
