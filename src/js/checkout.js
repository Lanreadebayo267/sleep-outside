import CheckoutProcess from "./CheckoutProcess.mjs";

document.addEventListener("DOMContentLoaded", () => {
  const checkout = new CheckoutProcess("cart", "#orderSummary");
  checkout.init();

  // Update totals when zip code is filled
  const zipInput = document.querySelector("#zip");
  if (zipInput) {
    zipInput.addEventListener("blur", () => {
      checkout.calculateOrderTotal();
    });
  }

  // Handle checkout form submission
  const checkoutForm = document.querySelector("#checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const result = await checkout.checkout(checkoutForm);
        alert("Order successful!");
        localStorage.removeItem("cart");
        window.location.href = "/index.html";
      } catch {
        alert("Checkout failed. Please try again.");
      }
    });
  }
});