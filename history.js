// history.js
import { API_BASE, authHeader } from "./utils.js";

async function loadHistory() {
  const historyEl = document.getElementById("history");

  // Check login
  const token = localStorage.getItem("token");
  if (!token) {
    historyEl.innerHTML = `<p>Please <a href="login.html">login</a> to view purchase history.</p>`;
    return;
  }

  try {
    const res = await fetch(API_BASE + "/api/orders/my", {
      method: "GET",
      headers: {
        ...authHeader(),
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      historyEl.innerHTML = `<p>Error loading history or unauthorized. Please login again.</p>`;
      return;
    }

    const orders = await res.json();

    if (orders.length === 0) {
      historyEl.innerHTML = `<p>No orders found.</p>`;
      return;
    }

    // Render orders
    historyEl.innerHTML = orders
      .map(
        (o) => `
          <div class="order-box">
            <h3>Order ID: ${o._id}</h3>
            <p><b>Date:</b> ${new Date(o.createdAt).toLocaleString()}</p>
            <p><b>Total:</b> ₹${o.total}</p>

            <div class="order-items">
              ${o.items
                .map(
                  (item) => `
                <div class="order-item">
                  <p><b>${item.name}</b></p>
                  <p>Qty: ${item.quantity}</p>
                  <p>Price: ₹${item.price}</p>
                  <p>Color: ${item.color || "-"}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
      )
      .join("");
  } catch (err) {
    console.error(err);
    historyEl.textContent = "Error loading purchase history.";
  }
}

loadHistory();
