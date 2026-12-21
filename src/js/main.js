import '@/styles/main.scss';
import logoUrl from '@/assets/logo.svg';
import { fetchItems } from '@/js/api.js';
import { renderCards } from '@/js/render.js';

const apiUrl = typeof __API_URL__ !== 'undefined' ? __API_URL__ : 'http://localhost:3000/api';
const mode = typeof __MODE__ !== 'undefined' ? __MODE__ : 'development';

const logoLink = document.querySelector('.header__logo');
if (logoLink) {
  const img = document.createElement('img');
  img.src = logoUrl;
  img.alt = 'Логотип TaskHub';
  logoLink.prepend(img);
}

const envInfo = document.querySelector('#env-info');
if (envInfo) {
  envInfo.textContent = `Режим: ${mode} | API: ${apiUrl}`;
}

const grid = document.querySelector('#card-grid');
const searchInput = document.querySelector('#search-input');
const filterSelect = document.querySelector('#filter-select');
const reloadBtn = document.querySelector('#reload-btn');

let allItems = [];

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const category = filterSelect.value;

  const filtered = allItems.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const matchesQuery =
      item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  renderCards(grid, filtered);
}

async function loadData() {
  allItems = await fetchItems(apiUrl);
  applyFilters();
}

searchInput?.addEventListener('input', applyFilters);
filterSelect?.addEventListener('change', applyFilters);
reloadBtn?.addEventListener('click', loadData);

loadData();
