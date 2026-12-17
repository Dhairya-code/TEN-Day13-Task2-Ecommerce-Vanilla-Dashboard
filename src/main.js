import { buildCatalogue, filterCatalogue } from './dashboardLogic.js';

const CATALOGUE = buildCatalogue(5000);
const searchInput = document.getElementById('search-input');
const catFilter = document.getElementById('cat-filter');
const resetBtn = document.getElementById('reset-btn');
const grid = document.getElementById('results-grid');
const errorBanner = document.getElementById('error-banner');
const timingPill = document.getElementById('timing-pill');
const metricMatched = document.getElementById('metric-matched');
const metricInStock = document.getElementById('metric-instock');
const metricAvg = document.getElementById('metric-avg');

function render() {
  const start = performance.now();
  const { matched, inStockCount, avgPrice, error } = filterCatalogue(CATALOGUE, {
    query: searchInput?.value ?? '',
    category: catFilter?.value ?? 'All'
  });

  if (errorBanner) {
    errorBanner.hidden = !error;
    if (error) errorBanner.textContent = error;
  }

  if (metricMatched) metricMatched.textContent = String(matched.length);
  if (metricInStock) metricInStock.textContent = String(inStockCount);
  if (metricAvg) metricAvg.textContent = `$${avgPrice.toFixed(2)}`;

  const slice = matched.slice(0, 40);
  if (grid) {
    grid.innerHTML = slice.length
      ? slice
          .map(
            (p) => `
          <article class="item-card">
            <h3>${p.name}</h3>
            <p class="item-meta">${p.id} • ${p.category}</p>
            <p class="item-meta">${p.inStock ? 'In Stock' : 'Backorder'}</p>
            <p class="price">$${p.price.toFixed(2)}</p>
          </article>`
          )
          .join('')
      : '<article class="item-card"><h3>No matching products</h3></article>';
  }

  const elapsed = (performance.now() - start).toFixed(2);
  if (timingPill) timingPill.textContent = `5,000 SKUs • ${elapsed} ms`;
}

searchInput?.addEventListener('input', render);
catFilter?.addEventListener('change', render);
resetBtn?.addEventListener('click', () => {
  if (searchInput) searchInput.value = '';
  if (catFilter) catFilter.value = 'All';
  render();
});

render();
