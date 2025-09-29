document.addEventListener("DOMContentLoaded", () => {
  let cartCount = 0;
  let cartTotal = 0;

  const products = document.querySelectorAll(".product.card");
  const checkoutBtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const addBtn = product.querySelector(".add-btn");
    const removeBtn = product.querySelector(".remove-btn");
    const priceText = product.querySelector(".price").textContent;
    const price = parseFloat(priceText.replace("₱", "").replace(",", ""));

    // ADD
    addBtn.addEventListener("click", () => {
      cartCount++;
      cartTotal += price;
      updateCart();
    });

    // REMOVE
    removeBtn.addEventListener("click", () => {
      if (cartCount > 0) {
        cartCount--;
        cartTotal -= price;
        if (cartTotal < 0) cartTotal = 0;
        updateCart();
      }
    });
  });

  // ✅ Checkout
  checkoutBtn.addEventListener("click", () => {
    if (cartCount === 0) {
      alert("🛒 Your cart is empty!");
    } else {
      alert(
        `✅ Checkout successful!\n\nItems: ${cartCount}\nTotal: ₱${cartTotal.toFixed(2)}`
      );
      // Reset cart after checkout
      cartCount = 0;
      cartTotal = 0;
      updateCart();
    }
  });

  function updateCart() {
    document.getElementById("cart-count").textContent = cartCount;
    document.getElementById("cart-total").textContent = `₱${cartTotal.toFixed(2)}`;
  }
});
