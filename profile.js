import { API_BASE, authHeader } from "./utils.js";

async function loadProfile() {
  const res = await fetch(API_BASE + "/api/me", { headers: authHeader() });

  const user = await res.json();

  document.getElementById("profile").innerHTML = `
    <p><b>Name:</b> ${user.name}</p>
    <p><b>Email:</b> ${user.email}</p>
    <p><b>Purchases:</b> ${user.purchasesCount || 0}</p>
    <p><b>Wishlist items:</b> ${user.wishlist.length}</p>
  `;
}

loadProfile();
