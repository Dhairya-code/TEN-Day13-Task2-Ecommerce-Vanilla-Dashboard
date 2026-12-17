const CATEGORIES = ['Electronics', 'Apparel', 'Home', 'Fitness', 'Audio'];

export function buildCatalogue(count = 5000) {
  const n = typeof count === 'number' && count > 0 ? Math.min(Math.floor(count), 50000) : 0;
  const list = new Array(n);
  for (let i = 0; i < n; i++) {
    list[i] = {
      id: `SKU-${1000 + i}`,
      name: `Nova Item #${i + 1}`,
      category: CATEGORIES[i % CATEGORIES.length],
      price: Number((19.99 + (i % 80) * 1.5).toFixed(2)),
      inStock: i % 7 !== 0
    };
  }
  return list;
}

/**
 * Filters 5,000+ products safely in real time.
 * @param {unknown} products
 * @param {{ query?: unknown, category?: unknown, maxQueryLength?: number }} [filters]
 */
export function filterCatalogue(products, filters = {}) {
  try {
    if (!Array.isArray(products)) {
      return { matched: [], inStockCount: 0, avgPrice: 0, error: 'Products dataset must be an array.' };
    }
    const maxLen = typeof filters.maxQueryLength === 'number' && filters.maxQueryLength > 0 ? filters.maxQueryLength : 100;
    const rawQuery = typeof filters.query === 'string' ? filters.query.trim() : '';
    if (rawQuery.length > maxLen) {
      return { matched: [], inStockCount: 0, avgPrice: 0, error: `Query exceeds ${maxLen} characters.` };
    }

    const q = rawQuery.toLowerCase();
    const cat = typeof filters.category === 'string' && filters.category.trim() ? filters.category.trim() : 'All';

    const matched = [];
    let inStockCount = 0;
    let priceSum = 0;

    for (let i = 0; i < products.length; i++) {
      const p = products[i];
      if (!p || typeof p !== 'object') continue;
      if (cat !== 'All' && p.category !== cat) continue;
      if (q && !`${p.id ?? ''} ${p.name ?? ''} ${p.category ?? ''}`.toLowerCase().includes(q)) continue;
      matched.push(p);
      if (p.inStock) inStockCount++;
      if (typeof p.price === 'number') priceSum += p.price;
    }

    const avgPrice = matched.length ? Number((priceSum / matched.length).toFixed(2)) : 0;
    return { matched, inStockCount, avgPrice };
  } catch (err) {
    console.error('[FilterCatalogueError]', err);
    return { matched: [], inStockCount: 0, avgPrice: 0, error: 'Unexpected filter error.' };
  }
}
