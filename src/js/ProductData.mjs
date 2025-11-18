// src/js/ProductData.mjs
const baseURL = import.meta.env.VITE_SERVER_URL || '';

async function convertToJson(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Network response was not ok: ${response.status} ${response.statusText} ${text}`);
  }
  return response.json();
}

export default class ProductData {
  constructor() {}

  async getData(category) {
    if (!category) category = '';
    const url = `${baseURL}products/search/${encodeURIComponent(category)}`;
    const response = await fetch(url);
    const data = await convertToJson(response);
    return data?.Result ?? [];
  }

  async getProductById(id) {
    if (!id) throw new Error('Product id is required');
    const url = `${baseURL}product/${encodeURIComponent(id)}`;
    const response = await fetch(url);
    const data = await convertToJson(response);
    if (data?.Result) return data.Result;
    return data;
  }
}
