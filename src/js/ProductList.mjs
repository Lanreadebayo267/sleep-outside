import { renderListwithTemplate} from './utils.mjs';

function productCardTemplate(product) {
    return `
      <li class="product-card">
        <a href="../product_pages/index.html?product=${product.Id}">
          <img src="${product.Images.PrimaryMedium}" alt="${product.Name}">
          <h3>${product.Name}</h3>
          <p class="price">$${product.FinalPrice}</p>
        </a>
      </li>
    `;
}

export default class ProductList {
    constructor(category, dataSource, listElement) {
        this.category = category;
        this.dataSource = dataSource;
        this.listElement = listElement;
    }

    async init() {
        const list = await this.dataSource.getData();
        this.renderList(list);
    }

    renderList(list) {
        renderListwithTemplate(productCardTemplate, this.listElement, list);
    }
}