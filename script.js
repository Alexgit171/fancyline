const state = {
  currentScreen: 'home',
  images: [
    'assets/images/product-01.jpg',
    'assets/images/product-02.jpg',
    'assets/images/product-03.jpg',
    'assets/images/product-04.jpg',
    'assets/images/product-05.jpg',
    'assets/images/product-06.jpg'
  ],
  imageIndex: 0,
  sizes: ['42', '44', '46', '48', '50'],
  size: '42',
  colors: [
    { name: 'Зеленый', hex: '#9caeaa' },
    { name: 'Черный', hex: '#000000' },
    { name: 'Розовый', hex: '#f0cad8' },
    { name: 'Серый', hex: '#a9a9a9' }
  ],
  color: 'Зеленый',
  qty: 1,
  favorite: false,
  price: 9250,
  oldPrice: 33990,
  cartRemoved: false
};

const screens = document.querySelectorAll('.screen');
const switchButtons = document.querySelectorAll('[data-switch]');
const navLinks = document.querySelectorAll('[data-screen-link]');
const thumbsEl = document.getElementById('thumbs');
const mainImageEl = document.getElementById('mainImage');
const cartImageEl = document.getElementById('cartImage');
const sizeListEl = document.getElementById('sizeList');
const colorListEl = document.getElementById('colorList');
const qtyValueEl = document.getElementById('qtyValue');
const cartQtyValueEl = document.getElementById('cartQtyValue');
const selectedSizeLabel = document.getElementById('selectedSizeLabel');
const selectedColorLabel = document.getElementById('selectedColorLabel');
const cartSizeEl = document.getElementById('cartSize');
const cartColorEl = document.getElementById('cartColor');
const favTop = document.getElementById('favTop');
const cartFavBtn = document.getElementById('cartFavBtn');
const cartItem = document.getElementById('cartItem');
const emptyCartNote = document.getElementById('emptyCartNote');

const formatPrice = (value) => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;

function showScreen(name) {
  screens.forEach((screen) => screen.classList.toggle('active', screen.id === name));
  switchButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.switch === name));
  document.querySelectorAll('.nav a').forEach((link) => link.classList.remove('active'));
  const activeLink = document.querySelector(`.nav [data-screen-link="${name}"]`);
  if (activeLink) activeLink.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

switchButtons.forEach((btn) => btn.addEventListener('click', () => showScreen(btn.dataset.switch)));
navLinks.forEach((link) => link.addEventListener('click', (e) => { e.preventDefault(); showScreen(link.dataset.screenLink); }));

function renderThumbs() {
  thumbsEl.innerHTML = '';
  state.images.forEach((src, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `thumb${index === state.imageIndex ? ' active' : ''}`;
    btn.innerHTML = `<img src="${src}" alt="Фото товара ${index + 1}">`;
    btn.addEventListener('click', () => { state.imageIndex = index; updateGallery(); });
    thumbsEl.appendChild(btn);
  });
}

function updateGallery() {
  mainImageEl.src = state.images[state.imageIndex];
  cartImageEl.src = state.images[0];
  renderThumbs();
}

document.getElementById('prevSlide').addEventListener('click', () => {
  state.imageIndex = (state.imageIndex - 1 + state.images.length) % state.images.length;
  updateGallery();
});

document.getElementById('nextSlide').addEventListener('click', () => {
  state.imageIndex = (state.imageIndex + 1) % state.images.length;
  updateGallery();
});

function renderSizes() {
  sizeListEl.innerHTML = '';
  state.sizes.forEach((size) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `size-btn${size === state.size ? ' active' : ''}`;
    btn.textContent = size;
    btn.addEventListener('click', () => { state.size = size; renderSizes(); syncState(); });
    sizeListEl.appendChild(btn);
  });
}

function renderColors() {
  colorListEl.innerHTML = '';
  state.colors.forEach((color) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `color-dot${color.name === state.color ? ' active' : ''}`;
    btn.style.background = color.hex;
    btn.title = color.name;
    btn.addEventListener('click', () => { state.color = color.name; renderColors(); syncState(); });
    colorListEl.appendChild(btn);
  });
}

function updateFavorite() {
  favTop.classList.toggle('active', state.favorite);
  cartFavBtn.classList.toggle('active', state.favorite);
  favTop.textContent = state.favorite ? '♥' : '♡';
  cartFavBtn.textContent = state.favorite ? '♥' : '♡';
}

favTop.addEventListener('click', () => { state.favorite = !state.favorite; updateFavorite(); });
cartFavBtn.addEventListener('click', () => { state.favorite = !state.favorite; updateFavorite(); });

function setQty(value) { state.qty = Math.max(1, value); syncState(); }

document.getElementById('decreaseQty').addEventListener('click', () => setQty(state.qty - 1));
document.getElementById('increaseQty').addEventListener('click', () => setQty(state.qty + 1));
document.getElementById('cartDecrease').addEventListener('click', () => setQty(state.qty - 1));
document.getElementById('cartIncrease').addEventListener('click', () => setQty(state.qty + 1));
document.getElementById('addToCartBtn').addEventListener('click', () => { state.cartRemoved = false; syncState(); showScreen('cart'); });
document.getElementById('removeItemBtn').addEventListener('click', () => { state.cartRemoved = true; syncState(); });
document.getElementById('clearCartBtn').addEventListener('click', () => { state.cartRemoved = true; syncState(); });
document.getElementById('selectAllBtn').addEventListener('click', () => { state.cartRemoved = false; syncState(); });

function syncState() {
  qtyValueEl.textContent = state.qty;
  cartQtyValueEl.textContent = state.qty;
  selectedSizeLabel.textContent = state.size;
  selectedColorLabel.textContent = state.color;
  cartSizeEl.textContent = state.size;
  cartColorEl.textContent = state.color;
  const total = state.price * state.qty;
  const original = state.oldPrice * state.qty;
  const discount = original - total;
  document.getElementById('productPrice').textContent = formatPrice(state.price);
  document.getElementById('cartItemPrice').textContent = formatPrice(total);
  document.getElementById('summaryOriginal').textContent = state.cartRemoved ? '0 ₽' : formatPrice(original);
  document.getElementById('summaryDiscount').textContent = state.cartRemoved ? '0 ₽' : `−${formatPrice(discount)}`;
  document.getElementById('summaryTotal').textContent = state.cartRemoved ? '0 ₽' : formatPrice(total);
  cartItem.style.display = state.cartRemoved ? 'none' : 'grid';
  emptyCartNote.classList.toggle('show', state.cartRemoved);
  updateFavorite();
}

renderSizes();
renderColors();
updateGallery();
syncState();
