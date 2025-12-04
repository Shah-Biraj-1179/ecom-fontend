import { API_BASE, authHeader } from "./utils.js";

async function loadWishlist() {
  const res = await fetch(API_BASE + "/api/me", { headers: authHeader() });

  const user = await res.json();

  const list = document.getElementById("wishlist");

  if (!user.wishlist || user.wishlist.length === 0) {
    list.innerHTML = "<p>No wishlist items.</p>";
    return;
  }

  const productIds = user.wishlist.join(",");

  const prodRes = await fetch(API_BASE + "/api/products?ids=" + productIds);
  const products = await prodRes.json();

  list.innerHTML = products
    .map(
      (p) => `
    <div class="card">
      <img src="${p.img}" />
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="removeWish('${p._id}')">Remove</button>
      <button onclick="viewProduct(${p._id})">View</button>
    </div>
  `
    )
    .join("");
}

window.removeWish = async function (id) {
  await fetch(API_BASE + `/api/products/${id}/wishlist`, {
    method: "POST",
    headers: authHeader(),
  });
  loadWishlist();
};

loadWishlist();
