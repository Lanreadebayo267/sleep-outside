// ExternalServices.mjs
const baseURL = "http://wdd330-backend.onrender.com/checkout";  

async function convertToJson(res) {
  const data = await res.json();
  if (res.ok) {
    return data;
  } else {
    // Throw a structured error object
    throw { name: "servicesError", message: data };
  }
}

export default class ExternalServices {
  constructor() {
    // No local JSON; API provides everything
  }

  // Get products by category
  async getData(category) {
    const response = await fetch(`${baseURL}products/search/${category}`);
    const data = await convertToJson(response);
    return data.Result;
  }

  // Get a single product by ID
  async findProductById(id) {
    const response = await fetch(`${baseURL}product/${id}`);
    const data = await convertToJson(response);
    return data.Result;
  }

  // Send checkout request
  async checkout(payload) {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
    };

    const response = await fetch(`${baseURL}checkout/`, options);
    return convertToJson(response);
  }
}