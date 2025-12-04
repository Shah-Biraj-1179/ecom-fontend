import { API_BASE } from './utils.js';

const productsEl = document.getElementById("products");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const sortEl = document.getElementById("sort");
const filterStock = document.getElementById("filter-stock");

let cached = [];

async function load() {
  const res = await fetch(API_BASE + '/api/products');
  cached = await res.json();
  populateCategories();
  displayProducts(cached);
}

function populateCategories(){
  const set = new Set(cached.map(p=>p.category).filter(Boolean));
  categoryEl.innerHTML = `<option value="">All Categories</option>` + [...set].map(c => `<option value="${c}">${c}</option>`).join('');
}

function displayProducts(list){
  productsEl.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.image || p.img || 'https://via.placeholder.com/300'}" />
      <h3>${p.name}</h3>
      <div class="price">₹${p.price}</div>
      <div>Rating: ${p.rating || 0}</div>
      <div>${p.inStock ? 'In Stock' : 'Out of Stock'}</div>
      <button onclick="viewProduct('${p._id}')">View Details</button>
    </article>
  `).join('');
}

// search/filter hooks
searchEl.addEventListener('input', ()=> applyFilters());
categoryEl.addEventListener('change', ()=> applyFilters());
sortEl.addEventListener('change', ()=> applyFilters());
filterStock.addEventListener('change', ()=> applyFilters());

function applyFilters(){
  const q = searchEl.value.toLowerCase();
  let res = cached.filter(p => p.name.toLowerCase().includes(q) || (p.description && p.description.toLowerCase().includes(q)));
  const cat = categoryEl.value;
  if (cat) res = res.filter(p => p.category === cat);
  const stock = filterStock.value;
  if (stock === 'instock') res = res.filter(p => p.inStock);
  if (stock === 'out') res = res.filter(p => !p.inStock);
  const sort = sortEl.value;
  if (sort === 'price_asc') res.sort((a,b)=> a.price - b.price);
  if (sort === 'price_desc') res.sort((a,b)=> b.price - a.price);
  if (sort === 'rating') res.sort((a,b)=> (b.rating||0) - (a.rating||0));
  displayProducts(res);
}

// expose viewProduct for inline onclick
window.viewProduct = function(id){
  localStorage.setItem('productId', id);
  location.href = 'product.html';
};

load();
