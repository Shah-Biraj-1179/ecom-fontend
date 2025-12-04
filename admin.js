import { API_BASE, authHeader } from "./utils.js";

// DOM elements
const form = document.getElementById("add-product-form");
const list = document.getElementById("admin-product-list");

// Load all products
async function loadProducts() {
  const res = await fetch(API_BASE + "/api/products");
  const products = await res.json();

  list.innerHTML = products
    .map(
      (p) => `
      <div class="admin-item">
        <b>${p.name}</b> — ₹${p.price}
        <button onclick="deleteProduct('${p._id}')">Delete</button>
      </div>
    `
    )
    .join("");
}

// Add new product
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: form.name.value,
    price: Number(form.price.value),
    description: form.description.value,
    inStock: form.stock.value === "1",
    rating: Number(form.rating.value),
    colors: form.colors.value.split(",").map((c) => c.trim()),
    img: form.img.value,
  };

  const res = await fetch(API_BASE + "/api/admin/product", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify(data),
  });

  if (res.ok) {
    alert("Product added!");
    form.reset();
    loadProducts();
  } else {
    alert("Error adding product");
  }
});

// Delete a product
window.deleteProduct = async function (id) {
  if (!confirm("Delete this product?")) return;

  const res = await fetch(API_BASE + `/api/admin/product/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  });

  if (res.ok) {
    alert("Deleted.");
    loadProducts();
  } else {
    alert("Error deleting product");
  }
};

loadProducts();
