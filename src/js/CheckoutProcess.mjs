// CheckoutProcess.mjs
import { qs, getLocalStorage } from "../utils.mjs";
import ExternalServices from "./ExternalServices.mjs";

export default class CheckoutProcess {
  constructor(cartKey, outputSelector) {
    this.cartKey = cartKey;
    this.outputSelector = outputSelector;
    this.cartItems = [];
    this.itemTotal = 0;
    this.tax = 0;
    this.shipping = 0;
    this.orderTotal = 0;
    this.service = new ExternalServices(); // for sending checkout POST
  }

  init() {
    this.cartItems = getLocalStorage(this.cartKey) || [];
    this.calculateItemSubtotal();
    this.calculateOrderTotal();
  }

  calculateItemSubtotal() {
    this.itemTotal = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const subtotalEl = qs(`${this.outputSelector} #subtotal`);
    if (subtotalEl) subtotalEl.innerText = `$${this.itemTotal.toFixed(2)}`;
  }

  calculateOrderTotal() {
    this.tax = this.itemTotal * 0.06; // 6% sales tax
    this.shipping = this.cartItems.length > 0 ? 10 + (this.cartItems.length - 1) * 2 : 0;
    this.orderTotal = this.itemTotal + this.tax + this.shipping;
    this.displayOrderTotals();
  }

  displayOrderTotals() {
    const subtotalEl = qs(`${this.outputSelector} #subtotal`);
    const taxEl = qs(`${this.outputSelector} #tax`);
    const shippingEl = qs(`${this.outputSelector} #shipping`);
    const totalEl = qs(`${this.outputSelector} #orderTotal`);

    if (subtotalEl) subtotalEl.innerText = `$${this.itemTotal.toFixed(2)}`;
    if (taxEl) taxEl.innerText = `$${this.tax.toFixed(2)}`;
    if (shippingEl) shippingEl.innerText = `$${this.shipping.toFixed(2)}`;
    if (totalEl) totalEl.innerText = `$${this.orderTotal.toFixed(2)}`;
  }

  packageItems() {
    return this.cartItems.map((item) => ({
      id: item.Id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));
  }

  async checkout(form) {
    // Form validation
    const chk_status = form.checkValidity();
    form.reportValidity();
    if (!chk_status) return;

    const formData = new FormData(form);
    const orderData = {
      orderDate: new Date().toISOString(),
      fname: formData.get("firstName"),
      lname: formData.get("lastName"),
      street: formData.get("street"),
      city: formData.get("city"),
      state: formData.get("state"),
      zip: formData.get("zip"),
      cardNumber: formData.get("cardNumber"),
      expiration: formData.get("expiration"),
      code: formData.get("code"),
      items: this.packageItems(),
      orderTotal: this.orderTotal.toFixed(2),
      tax: this.tax.toFixed(2),
      shipping: this.shipping,
    };

    try {
      const response = await fetch(
        "https://wdd330-backend.onrender.com/checkout",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        }
      );

      const result = await response.json();
      if (!response.ok) throw { name: "servicesError", message: result };

      console.log("Order successful:", result);

      // Happy Path: clear cart and redirect to success page
      localStorage.removeItem(this.cartKey);
      window.location.href = "./success.html";

      return result;
    } catch (err) {
      console.error("Checkout failed:", err);
      // Could call a utility alert here to show errors to the user
      throw err;
    }
  }
}