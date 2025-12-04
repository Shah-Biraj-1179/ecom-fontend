import { API_BASE, authHeader } from "./utils.js";

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("cust-name").value.trim();
  const address = document.getElementById("cust-address").value.trim();

  const order = {
    items: cart.map((c) => ({
      id: c.id,
      name: c.name,
      price: c.price,
      quantity: c.quantity,
      color: c.color || "Default"
    })),
    address,
  };

  const res = await fetch(API_BASE + "/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify(order),
  });

  if (!res.ok) {
    alert("Login required to place order.");
    return;
  }

  const data = await res.json();

  alert("Order placed! ID: " + data._id);

  // Clear cart
  cart = [];
  localStorage.setItem("simpleCart", "[]");
  updateCartUI();
  closeCheckout();
});
