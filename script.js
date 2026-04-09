const baseProducts = [
  {
    id: 1,
    sku: '808589003',
    sourceId: 'p1',
    title: 'Пуховик с капюшоном',
    image: 'assets/images/catalog-01.jpg',
    detailImages: [
      'assets/images/detail-green-01.jpg',
      'assets/images/detail-green-02.jpg',
      'assets/images/detail-green-03.jpg',
      'assets/images/detail-green-04.jpg',
      'assets/images/detail-green-05.jpg',
      'assets/images/detail-green-06.jpg'
    ],
    price: 9250,
    oldPrice: 33990,
    discount: 73,
    rating: 4.8,
    watching: 24,
    sleeveLength: 74,
    sizes: ['42', '44', '46', '48', '50'],
    colors: [
      { name: 'Зеленый', hex: '#9caeaa' },
      { name: 'Черный', hex: '#000000' },
      { name: 'Розовый', hex: '#efc8d6' },
      { name: 'Серый', hex: '#9b9b9b' }
    ],
    fabric: ['Полиэстер', 'Пух'],
    season: ['Зима'],
    category: 'Одежда',
    isNew: false,
    popularity: 93
  },
  {
    id: 2,
    sku: '808589014',
    sourceId: 'p2',
    title: 'Пуховик с капюшоном',
    image: 'assets/images/catalog-02.jpg',
    detailImages: ['assets/images/catalog-02.jpg'],
    price: 8400,
    oldPrice: 23990,
    discount: 65,
    rating: 4.7,
    watching: 18,
    sleeveLength: 78,
    sizes: ['42', '44', '46'],
    colors: [
      { name: 'Красный', hex: '#ff1616' },
      { name: 'Черный', hex: '#000000' }
    ],
    fabric: ['Нейлон', 'Полиэстер'],
    season: ['Демисезон', 'Зима'],
    category: 'Одежда',
    isNew: true,
    popularity: 86
  },
  {
    id: 3,
    sku: '808589025',
    sourceId: 'p3',
    title: 'Пуховик с капюшоном',
    image: 'assets/images/catalog-03.jpg',
    detailImages: ['assets/images/catalog-03.jpg'],
    price: 3590,
    oldPrice: 19990,
    discount: 82,
    rating: 4.6,
    watching: 7,
    sleeveLength: 82,
    sizes: ['42', '44', '46', '48'],
    colors: [
      { name: 'Молочный', hex: '#ebe8ca' },
      { name: 'Серый', hex: '#888888' }
    ],
    fabric: ['Полиэстер'],
    season: ['Осень', 'Весна'],
    category: 'Одежда',
    isNew: false,
    popularity: 81
  },
  {
    id: 4,
    sku: '808589031',
    sourceId: 'p4',
    title: 'Пуховик с капюшоном',
    image: 'assets/images/catalog-04.jpg',
    detailImages: ['assets/images/catalog-04.jpg'],
    price: 16820,
    oldPrice: 49790,
    discount: 66,
    rating: 4.9,
    watching: 16,
    sleeveLength: 88,
    sizes: ['42', '44', '46', '48'],
    colors: [
      { name: 'Молочный', hex: '#ede9d2' },
      { name: 'Черный', hex: '#000000' },
      { name: 'Зеленый', hex: '#13a115' }
    ],
    fabric: ['Полиэстер', 'Оксфорд'],
    season: ['Зима'],
    category: 'Одежда',
    isNew: true,
    popularity: 95
  },
  {
    id: 5,
    sku: '808589044',
    title: 'Зимняя куртка с меховой отделкой',
    sourceId: 'p5',
    image: 'assets/images/catalog-05.jpg',
    detailImages: ['assets/images/catalog-05.jpg'],
    price: 6790,
    oldPrice: 24990,
    discount: 73,
    rating: 4.5,
    watching: 9,
    sleeveLength: 92,
    sizes: ['42', '44', '46', '48', '50'],
    colors: [
      { name: 'Серый', hex: '#909090' },
      { name: 'Молочный', hex: '#e6e2cc' },
      { name: 'Черный', hex: '#000000' }
    ],
    fabric: ['Грета', 'Полиэстер'],
    season: ['Зима'],
    category: 'Одежда',
    isNew: false,
    popularity: 84
  },
  {
    id: 6,
    sku: '808589058',
    sourceId: 'p6',
    title: 'Стеганый пуховик с капюшоном',
    image: 'assets/images/catalog-06.jpg',
    detailImages: ['assets/images/catalog-06.jpg'],
    price: 8690,
    oldPrice: 31990,
    discount: 73,
    rating: 4.8,
    watching: 21,
    sleeveLength: 96,
    sizes: ['42', '44', '46'],
    colors: [
      { name: 'Черный', hex: '#000000' },
      { name: 'Серый', hex: '#9a9a9a' }
    ],
    fabric: ['Полиэстер', 'Дюспо'],
    season: ['Зима', 'Осень'],
    category: 'Одежда',
    isNew: true,
    popularity: 88
  }
];

const catalogProducts = [...baseProducts];

const filterMeta = {
  sizes: ['42', '44', '46', '48', '50'],
  colors: [
    { id: 'sage', bucket: 'green', name: 'Зеленый', hex: '#9caeaa' },
    { id: 'black', bucket: 'black', name: 'Черный', hex: '#000000' },
    { id: 'pink', bucket: 'pink', name: 'Розовый', hex: '#efc8d6' },
    { id: 'gray', bucket: 'gray', name: 'Серый', hex: '#9b9b9b' },
    { id: 'red', bucket: 'red', name: 'Красный', hex: '#ff1616' },
    { id: 'milky', bucket: 'milky', name: 'Молочный', hex: '#ebe8ca' },
    { id: 'green', bucket: 'green', name: 'Зеленый', hex: '#0b9f0a' }
  ],
  priceRanges: [
    { label: '0 ₽ - 4 000 ₽', min: 0, max: 4000 },
    { label: '4 000 ₽ - 7 500 ₽', min: 4000, max: 7500 },
    { label: '7 500 ₽ - 12 000 ₽', min: 7500, max: 12000 },
    { label: '12 000 ₽ - 19 000 ₽', min: 12000, max: 19000 },
    { label: '19 000 ₽ - 25 000 ₽', min: 19000, max: 25000 }
  ],
  fabrics: ['Полиэстер', 'Нейлон', 'Оксфорд', 'Грета', 'Дюспо', 'Пух'],
  seasons: ['Демисезон', 'Зима', 'Осень', 'Весна']
};

const state = {
  currentScreen: 'home',
  returnScreen: 'catalog',
  currentProduct: baseProducts[0],
  images: [],
  imageIndex: 0,
  size: '42',
  color: 'Зеленый',
  qty: 1,
  favorite: false,
  cartRemoved: false,
  cartItem: null,
  filters: {
    sizes: new Set(),
    colors: new Set(),
    priceRanges: new Set(),
    fabrics: new Set(),
    seasons: new Set(),
    sort: 'popular',
    page: 1,
    perPage: 6,
    sleeveLength: 160
  },
  renderedCatalog: []
};

const screens = document.querySelectorAll('.screen');
const navLinks = document.querySelectorAll('[data-screen-link]');
const switchButtons = document.querySelectorAll('[data-switch]');
const thumbsEl = document.getElementById('thumbs');
const mainImageEl = document.getElementById('mainImage');
const sizeListEl = document.getElementById('sizeList');
const colorListEl = document.getElementById('colorList');
const qtyValueEl = document.getElementById('qtyValue');
const cartQtyValueEl = document.getElementById('cartQtyValue');
const selectedSizeLabel = document.getElementById('selectedSizeLabel');
const selectedColorLabel = document.getElementById('selectedColorLabel');
const detailTitleEl = document.getElementById('detailTitle');
const detailRatingEl = document.getElementById('detailRating');
const detailOldPriceEl = document.getElementById('detailOldPrice');
const detailBadgeEl = document.getElementById('detailBadge');
const detailWatchingEl = document.getElementById('detailWatching');
const cartImageEl = document.getElementById('cartImage');
const cartTitleEl = document.getElementById('cartTitle');
const cartSkuEl = document.getElementById('cartSku');
const cartSizeEl = document.getElementById('cartSize');
const cartColorEl = document.getElementById('cartColor');
const cartItem = document.getElementById('cartItem');
const emptyCartNote = document.getElementById('emptyCartNote');
const favTop = document.getElementById('favTop');
const cartFavBtn = document.getElementById('cartFavBtn');
const catalogGrid = document.getElementById('catalogGrid');
const paginationEl = document.getElementById('pagination');
const catalogEmpty = document.getElementById('catalogEmpty');
const sleeveRange = document.getElementById('sleeveRange');
const sleeveRangeValues = document.querySelector('.range-values');

const formatPrice = (value) => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;

function showScreen(name) {
  state.currentScreen = name;
  screens.forEach((screen) => screen.classList.toggle('active', screen.id === name));
  document.querySelectorAll('.nav a').forEach((link) => link.classList.remove('active'));
  document.querySelectorAll(`.nav [data-screen-link="${name}"]`).forEach((link) => link.classList.add('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showScreen(link.dataset.screenLink);
  });
});

switchButtons.forEach((button) => {
  button.addEventListener('click', () => showScreen(button.dataset.switch));
});

document.querySelectorAll('.filter-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    button.parentElement.classList.toggle('open');
  });
});

function normalizeColorBucket(name) {
  const value = String(name).toLowerCase();
  if (value.includes('зелен')) return 'green';
  if (value.includes('черн')) return 'black';
  if (value.includes('роз')) return 'pink';
  if (value.includes('сер')) return 'gray';
  if (value.includes('крас')) return 'red';
  if (value.includes('мол')) return 'milky';
  return value;
}

function rotateProducts(items, step) {
  if (!items.length) return [];
  const offset = step % items.length;
  return items.slice(offset).concat(items.slice(0, offset));
}

function getSelectedColorBuckets() {
  return new Set(
    [...state.filters.colors]
      .map((id) => filterMeta.colors.find((item) => item.id === id))
      .filter(Boolean)
      .map((item) => item.bucket)
  );
}

function hasActiveFilters() {
  const { sizes, colors, priceRanges, fabrics, seasons, sleeveLength } = state.filters;
  return Boolean(
    sizes.size || colors.size || priceRanges.size || fabrics.size || seasons.size || sleeveLength < 160
  );
}

function getFilteredProducts() {
  let filtered = [...catalogProducts];
  const { sizes, priceRanges, fabrics, seasons, sleeveLength } = state.filters;
  const colorBuckets = getSelectedColorBuckets();

  if (sizes.size) {
    filtered = filtered.filter((product) => product.sizes.some((size) => sizes.has(size)));
  }

  if (colorBuckets.size) {
    filtered = filtered.filter((product) => product.colors.some((color) => colorBuckets.has(normalizeColorBucket(color.name))));
  }

  if (priceRanges.size) {
    filtered = filtered.filter((product) => {
      return [...priceRanges].some((index) => {
        const range = filterMeta.priceRanges[Number(index)];
        return range && product.price >= range.min && product.price <= range.max;
      });
    });
  }

  if (fabrics.size) {
    filtered = filtered.filter((product) => product.fabric.some((fabric) => fabrics.has(fabric)));
  }

  if (seasons.size) {
    filtered = filtered.filter((product) => product.season.some((season) => seasons.has(season)));
  }

  filtered = filtered.filter((product) => product.sleeveLength <= sleeveLength);

  if (state.filters.sort === 'new') {
    filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
  } else {
    filtered.sort((a, b) => b.popularity - a.popularity);
  }

  return filtered;
}

function updateRangeLabels() {
  if (!sleeveRangeValues) return;
  sleeveRangeValues.innerHTML = `<span>70</span><span>${state.filters.sleeveLength}</span><span>160</span>`;
}

sleeveRange.addEventListener('input', () => {
  state.filters.sleeveLength = Number(sleeveRange.value);
  state.filters.page = 1;
  updateRangeLabels();
  renderCatalog();
});

function renderFilterButtons() {
  const sizeFilter = document.getElementById('sizeFilter');
  const colorFilter = document.getElementById('colorFilter');
  const priceFilter = document.getElementById('priceFilter');
  const fabricFilter = document.getElementById('fabricFilter');
  const seasonFilter = document.getElementById('seasonFilter');

  sizeFilter.innerHTML = filterMeta.sizes.map((size) => (
    `<button class="filter-size-btn${state.filters.sizes.has(size) ? ' active' : ''}" data-filter="size" data-value="${size}">${size}</button>`
  )).join('');

  colorFilter.innerHTML = filterMeta.colors.map((color) => (
    `<button class="filter-color-btn${state.filters.colors.has(color.id) ? ' active' : ''}" data-filter="color" data-value="${color.id}" style="background:${color.hex};" aria-label="${color.name}"></button>`
  )).join('');

  priceFilter.innerHTML = filterMeta.priceRanges.map((range, index) => (
    `<button class="${state.filters.priceRanges.has(String(index)) ? 'active' : ''}" data-filter="price" data-value="${index}">${range.label}</button>`
  )).join('');

  fabricFilter.innerHTML = filterMeta.fabrics.map((fabric) => (
    `<button class="chip-btn${state.filters.fabrics.has(fabric) ? ' active' : ''}" data-filter="fabric" data-value="${fabric}">${fabric}</button>`
  )).join('');

  seasonFilter.innerHTML = filterMeta.seasons.map((season) => (
    `<button class="chip-btn${state.filters.seasons.has(season) ? ' active' : ''}" data-filter="season" data-value="${season}">${season}</button>`
  )).join('');

  sleeveRange.value = state.filters.sleeveLength;
  updateRangeLabels();

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.value;
      const type = button.dataset.filter;
      let targetSet = null;

      if (type === 'size') targetSet = state.filters.sizes;
      if (type === 'color') targetSet = state.filters.colors;
      if (type === 'price') targetSet = state.filters.priceRanges;
      if (type === 'fabric') targetSet = state.filters.fabrics;
      if (type === 'season') targetSet = state.filters.seasons;
      if (!targetSet) return;

      if (targetSet.has(value)) targetSet.delete(value);
      else targetSet.add(value);

      state.filters.page = 1;
      renderFilterButtons();
      renderCatalog();
    });
  });
}

function createCatalogCard(product) {
  return `
    <article class="catalog-card" data-product-id="${product.id}">
      <div class="catalog-card__img">
        <img src="${product.image}" alt="${product.title}">
      </div>
      <div class="catalog-card__body">
        <h3 class="catalog-card__title">${product.title}</h3>
        <div class="catalog-card__price-row">
          <strong class="catalog-card__price">${formatPrice(product.price)}</strong>
          <span class="catalog-card__old">${formatPrice(product.oldPrice)}</span>
          <span class="catalog-card__badge">Скидка -${product.discount}%</span>
        </div>
        <div class="catalog-card__colors">
          ${product.colors.map((color) => `<span class="card-color" style="background:${color.hex};" title="${color.name}"></span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

function renderPagination(totalPages) {
  if (totalPages <= 1) {
    paginationEl.innerHTML = '';
    return;
  }

  let html = `<button ${state.filters.page === 1 ? 'disabled' : ''} data-page="prev">‹</button>`;
  for (let page = 1; page <= totalPages; page += 1) {
    html += `<button class="${page === state.filters.page ? 'active' : ''}" data-page="${page}">${page}</button>`;
  }
  html += `<button ${state.filters.page === totalPages ? 'disabled' : ''} data-page="next">›</button>`;
  paginationEl.innerHTML = html;

  paginationEl.querySelectorAll('[data-page]').forEach((button) => {
    button.addEventListener('click', () => {
      const { page } = button.dataset;
      if (page === 'prev' && state.filters.page > 1) state.filters.page -= 1;
      if (page === 'next' && state.filters.page < totalPages) state.filters.page += 1;
      if (!Number.isNaN(Number(page))) state.filters.page = Number(page);
      renderCatalog();
    });
  });
}

function getCurrentPageItems(products) {
  const activeFilters = hasActiveFilters();
  if (!products.length) return { items: [], totalPages: 1 };

  if (activeFilters) {
    const totalPages = Math.max(1, Math.ceil(products.length / state.filters.perPage));
    if (state.filters.page > totalPages) state.filters.page = totalPages;
    const start = (state.filters.page - 1) * state.filters.perPage;
    return {
      items: products.slice(start, start + state.filters.perPage),
      totalPages
    };
  }

  const totalPages = 3;
  if (state.filters.page > totalPages) state.filters.page = totalPages;
  return {
    items: rotateProducts(products, state.filters.page - 1),
    totalPages
  };
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  state.renderedCatalog = filtered;
  const { items, totalPages } = getCurrentPageItems(filtered);

  catalogGrid.innerHTML = items.map(createCatalogCard).join('');
  catalogEmpty.classList.toggle('hidden', items.length > 0);
  renderPagination(items.length ? totalPages : 0);

  catalogGrid.querySelectorAll('.catalog-card').forEach((card) => {
    card.addEventListener('click', () => {
      const productId = Number(card.dataset.productId);
      const product = catalogProducts.find((item) => item.id === productId);
      if (product) openProduct(product);
    });
  });
}

function renderThumbs() {
  thumbsEl.innerHTML = '';
  state.images.forEach((src, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `thumb${index === state.imageIndex ? ' active' : ''}`;
    button.innerHTML = `<img src="${src}" alt="Фото товара ${index + 1}">`;
    button.addEventListener('click', () => {
      state.imageIndex = index;
      updateGallery();
    });
    thumbsEl.appendChild(button);
  });
}

function updateGallery() {
  mainImageEl.src = state.images[state.imageIndex];
  renderThumbs();
  const showArrows = state.images.length > 1;
  document.getElementById('prevSlide').style.display = showArrows ? 'grid' : 'none';
  document.getElementById('nextSlide').style.display = showArrows ? 'grid' : 'none';
}

function renderSizes() {
  sizeListEl.innerHTML = '';
  state.currentProduct.sizes.forEach((size) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `size-btn${size === state.size ? ' active' : ''}`;
    button.textContent = size;
    button.addEventListener('click', () => {
      state.size = size;
      renderSizes();
      syncState();
    });
    sizeListEl.appendChild(button);
  });
}

function renderColors() {
  colorListEl.innerHTML = '';
  state.currentProduct.colors.forEach((color) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `color-dot${color.name === state.color ? ' active' : ''}`;
    button.style.background = color.hex;
    button.title = color.name;
    button.addEventListener('click', () => {
      state.color = color.name;
      renderColors();
      syncState();
    });
    colorListEl.appendChild(button);
  });
}

function updateFavorite() {
  favTop.classList.toggle('active', state.favorite);
  cartFavBtn.classList.toggle('active', state.favorite);
  favTop.textContent = state.favorite ? '♥' : '♡';
  cartFavBtn.textContent = state.favorite ? '♥' : '♡';
}

function openProduct(product) {
  state.returnScreen = state.currentScreen === 'product' ? 'catalog' : state.currentScreen;
  state.currentProduct = product;
  state.images = product.detailImages && product.detailImages.length ? product.detailImages : [product.image];
  state.imageIndex = 0;
  state.size = product.sizes[0];
  state.color = product.colors[0].name;
  state.qty = 1;

  detailTitleEl.textContent = product.title;
  detailRatingEl.textContent = `(${product.rating})`;
  detailOldPriceEl.textContent = formatPrice(product.oldPrice);
  detailBadgeEl.textContent = `Скидка -${product.discount}%`;
  detailWatchingEl.textContent = `👁 ${product.watching} человек смотрит товар прямо сейчас`;

  renderSizes();
  renderColors();
  updateGallery();
  syncState();
  showScreen('product');
}

document.getElementById('prevSlide').addEventListener('click', () => {
  state.imageIndex = (state.imageIndex - 1 + state.images.length) % state.images.length;
  updateGallery();
});

document.getElementById('nextSlide').addEventListener('click', () => {
  state.imageIndex = (state.imageIndex + 1) % state.images.length;
  updateGallery();
});

favTop.addEventListener('click', () => {
  state.favorite = !state.favorite;
  updateFavorite();
});

cartFavBtn.addEventListener('click', () => {
  state.favorite = !state.favorite;
  updateFavorite();
});

function setQty(nextQty) {
  state.qty = Math.max(1, nextQty);
  syncState();
}

document.getElementById('decreaseQty').addEventListener('click', () => setQty(state.qty - 1));
document.getElementById('increaseQty').addEventListener('click', () => setQty(state.qty + 1));
document.getElementById('cartDecrease').addEventListener('click', () => setQty(state.qty - 1));
document.getElementById('cartIncrease').addEventListener('click', () => setQty(state.qty + 1));

document.getElementById('addToCartBtn').addEventListener('click', () => {
  state.cartItem = {
    ...state.currentProduct,
    selectedSize: state.size,
    selectedColor: state.color,
    qty: state.qty
  };
  state.cartRemoved = false;
  syncState();
  showScreen('cart');
});

document.getElementById('removeItemBtn').addEventListener('click', () => {
  state.cartRemoved = true;
  syncState();
});

document.getElementById('clearCartBtn').addEventListener('click', () => {
  state.cartRemoved = true;
  syncState();
});

document.getElementById('selectAllBtn').addEventListener('click', () => {
  if (state.cartItem) state.cartRemoved = false;
  syncState();
});

document.getElementById('sortSelect').addEventListener('change', (event) => {
  state.filters.sort = event.target.value;
  state.filters.page = 1;
  renderCatalog();
});

function syncState() {
  const product = state.currentProduct;
  const cartData = state.cartItem || {
    ...product,
    selectedSize: state.size,
    selectedColor: state.color,
    qty: state.qty
  };

  qtyValueEl.textContent = state.qty;
  selectedSizeLabel.textContent = state.size;
  selectedColorLabel.textContent = state.color;
  document.getElementById('productPrice').textContent = formatPrice(product.price);

  cartQtyValueEl.textContent = cartData.qty;
  cartSizeEl.textContent = cartData.selectedSize;
  cartColorEl.textContent = cartData.selectedColor;
  cartTitleEl.textContent = cartData.title;
  cartSkuEl.textContent = `Артикул: ${cartData.sku}`;
  cartImageEl.src = cartData.image;
  cartImageEl.alt = cartData.title;

  const total = cartData.price * cartData.qty;
  const original = cartData.oldPrice * cartData.qty;
  const discount = original - total;

  document.getElementById('cartItemPrice').textContent = formatPrice(total);
  document.getElementById('cartOldPrice').textContent = formatPrice(original);
  document.getElementById('summaryOriginal').textContent = state.cartRemoved || !state.cartItem ? '0 ₽' : formatPrice(original);
  document.getElementById('summaryDiscount').textContent = state.cartRemoved || !state.cartItem ? '0 ₽' : `−${formatPrice(discount)}`;
  document.getElementById('summaryTotal').textContent = state.cartRemoved || !state.cartItem ? '0 ₽' : formatPrice(total);

  cartItem.style.display = state.cartRemoved || !state.cartItem ? 'none' : 'grid';
  emptyCartNote.classList.toggle('show', state.cartRemoved || !state.cartItem);
  updateFavorite();
}

renderFilterButtons();
renderCatalog();
openProduct(baseProducts[0]);
state.cartItem = null;
state.cartRemoved = true;
syncState();
showScreen('home');


document.getElementById('backToCatalog').addEventListener('click', () => {
  showScreen(state.returnScreen || 'catalog');
});
