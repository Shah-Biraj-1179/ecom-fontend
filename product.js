import { API_BASE, authHeader } from './utils.js';

const id = localStorage.getItem('productId');
async function load() {
  if (!id) return alert('No product selected');
  const r = await fetch(API_BASE + '/api/products/' + id);
  if (!r.ok) return alert('Product not found');
  const p = await r.json();
  document.getElementById('p-name').textContent = p.name;
  document.getElementById('p-img').src = p.image || p.img || 'https://via.placeholder.com/200';
  document.getElementById('p-desc').textContent = p.description || '';
  document.getElementById('p-price').textContent = p.price;
  document.getElementById('p-rating').textContent = p.rating || 0;
  document.getElementById('p-colors').textContent = (p.colors || []).join(', ');
  document.getElementById('p-stock').textContent = p.inStock ? 'In Stock' : 'Out of Stock';

  const colorSelect = document.getElementById('select-color');
  colorSelect.innerHTML = (p.colors || ['Default']).map(c => `<option value="${c}">${c}</option>`).join('');
}
load();

document.getElementById('add-cart').addEventListener('click', () => {
  const qty = Number(document.getElementById('select-qty').value) || 1;
  const color = document.getElementById('select-color').value;
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const existing = cart.find(i => i.productId === id && i.color === color);
  if (existing) existing.quantity += qty;
  else cart.push({ productId: id, quantity: qty, color, price: Number(document.getElementById('p-price').textContent), name: document.getElementById('p-name').textContent });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart');
});

document.getElementById('toggle-wishlist').addEventListener('click', async () => {
  const token = localStorage.getItem('token');
  if (!token) return alert('Please login to use wishlist');
  const r = await fetch(API_BASE + '/api/products/' + id + '/wishlist', {
    method: 'POST',
    headers: { 'Content-Type':'application/json', ...authHeader() }
  });
  const data = await r.json();
  if (!r.ok) return alert(data.error || 'Failed');
  alert('Wishlist updated');
});
