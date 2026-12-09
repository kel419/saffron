const restaurantConfig = {
  name: 'Saffron & Stone',
  address: 'Osu, Accra, Ghana',
  phone: '0530830488',
  email: 'hello@saffronandstone.example',
  whatsapp: '233530830488',
  coordinates: [5.556, -0.183],
  hours: [
    ['Monday', 'Closed'],
    ['Tuesday - Friday', '11:30 - 22:00'],
    ['Saturday', '10:00 - 22:00'],
    ['Sunday', '10:00 - 18:00'],
  ],
}

const menuItems = [
  { id: 'burrata', name: 'Burrata & garden tomatoes', category: 'Small plates', price: 12, description: 'Heirloom tomatoes, basil oil, toasted sourdough.', image: 'photo-1608039829572-78524f79c4c7', tag: 'A HOUSE FAVORITE', vegetarian: true },
  { id: 'carrots', name: 'Honey-roasted carrots', category: 'Small plates', price: 9, description: 'Whipped feta, dill, warm flatbread, a little chili.', image: 'photo-1512621776951-a57141f2eefd', tag: 'VEG-FRIENDLY', vegetarian: true },
  { id: 'bread', name: 'Bread, butter & the good oil', category: 'Small plates', price: 7, description: 'Still-warm sourdough, cultured butter, herb oil.', image: 'photo-1509440159596-0249088772ff', tag: 'MADE HERE', vegetarian: true },
  { id: 'chicken', name: 'The Sunday roast chicken', category: 'From the fire', price: 24, description: 'Lemon, rosemary, crispy potatoes, pan jus.', image: 'photo-1532550907401-a500c9a57435', tag: 'WOOD-FIRED', vegetarian: false },
  { id: 'steak', name: 'Ribeye for the table', category: 'From the fire', price: 32, description: '280g, chimichurri, charred greens, sea salt.', image: 'photo-1546833999-b9f581a1996d', tag: 'TO SHARE', vegetarian: false },
  { id: 'mushroom', name: 'Wild mushroom risotto', category: 'From the fire', price: 19, description: 'Slow-stirred rice, woodland mushrooms, parmesan.', image: 'photo-1476124369491-e7addf5db371', tag: 'VEG-FRIENDLY', vegetarian: true },
  { id: 'tart', name: 'Olive oil chocolate tart', category: 'Something sweet', price: 10, description: 'Dark chocolate, flaky salt, creme fraiche.', image: 'photo-1578985545062-69928b1d9587', tag: 'A LITTLE TREAT', vegetarian: true },
  { id: 'pudding', name: 'Warm pear pudding', category: 'Something sweet', price: 9, description: 'Vanilla custard, brown butter, a scoop of cream.', image: 'photo-1563805042-7684c019e1cb', tag: 'SEASONAL', vegetarian: true },
  { id: 'lemonade', name: 'House-made lemonade', category: 'Drinks', price: 5, description: 'Fresh lemons, garden mint, just enough sparkle.', image: 'photo-1544145945-f90425340c7e', tag: 'MADE FRESH', vegetarian: true },
]

const categories = ['Everything', 'Small plates', 'From the fire', 'Something sweet', 'Drinks']
const mapThemes = {
  light: { url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>' },
  street: { url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' },
  dark: { url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' },
  topo: { url: 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by Humanitarian OpenStreetMap Team' },
}

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })
const elements = {
  categoryList: document.querySelector('#category-list'),
  menuGrid: document.querySelector('#menu-grid'),
  menuSearch: document.querySelector('#menu-search'),
  cartCount: document.querySelector('#cart-count'),
  cartTrigger: document.querySelector('#cart-trigger'),
  orderDialog: document.querySelector('#order-dialog'),
  orderItems: document.querySelector('#order-items'),
  orderEmpty: document.querySelector('#order-empty'),
  orderTotal: document.querySelector('#order-total'),
  subtotal: document.querySelector('#subtotal-value'),
  checkoutForm: document.querySelector('#checkout-form'),
}

let activeCategory = 'Everything'
let toastTimer
let map
let tileLayer
let attributionControl
let activeMapTheme = 'light'
let cart = loadCart()

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('saffron-cart') || '[]')
    return Array.isArray(saved) ? saved.filter((line) => menuItems.some((item) => item.id === line.id) && Number.isInteger(line.quantity) && line.quantity > 0) : []
  } catch {
    return []
  }
}

function renderCategories() {
  elements.categoryList.innerHTML = categories.map((category) => `<button class="category-button${activeCategory === category ? ' is-active' : ''}" type="button" data-category="${category}" aria-pressed="${activeCategory === category}">${category}</button>`).join('')
}

function renderMenu() {
  const search = elements.menuSearch.value.trim().toLowerCase()
  const visibleItems = menuItems.filter((item) => (activeCategory === 'Everything' || item.category === activeCategory) && `${item.name} ${item.description} ${item.tag}`.toLowerCase().includes(search))

  elements.menuGrid.innerHTML = visibleItems.length
    ? visibleItems.map((item) => `<article class="menu-card"><div class="menu-card-image"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=700&amp;q=80" alt="${item.name}" loading="lazy" /><span class="menu-tag">${item.tag}</span><button class="add-button" type="button" data-add="${item.id}" aria-label="Add ${item.name} to your order">+</button></div><div class="menu-card-info"><div><span class="menu-category">${item.category}${item.vegetarian ? ' <span aria-label="vegetarian">· VEG</span>' : ''}</span><h3>${item.name}</h3><p>${item.description}</p></div><strong class="menu-price">${money.format(item.price)}</strong></div></article>`).join('')
    : '<p class="no-results">Nothing on the menu by that name. Try another search.</p>'
}

function saveCart() {
  localStorage.setItem('saffron-cart', JSON.stringify(cart))
  renderCart()
}

function addToCart(id) {
  const existing = cart.find((line) => line.id === id)
  if (existing) existing.quantity += 1
  else cart.push({ id, quantity: 1 })
  saveCart()
  showToast(`${menuItems.find((item) => item.id === id).name} added to your order`)
}

function changeQuantity(id, amount) {
  const line = cart.find((entry) => entry.id === id)
  if (!line) return
  line.quantity += amount
  cart = cart.filter((entry) => entry.quantity > 0)
  saveCart()
}

function renderCart() {
  const count = cart.reduce((total, line) => total + line.quantity, 0)
  const subtotal = cart.reduce((total, line) => total + menuItems.find((item) => item.id === line.id).price * line.quantity, 0)
  elements.cartCount.textContent = count
  elements.cartTrigger.setAttribute('aria-label', `Open your order, ${count} ${count === 1 ? 'item' : 'items'}`)
  elements.orderEmpty.hidden = count > 0
  elements.orderItems.hidden = count === 0
  elements.orderTotal.hidden = count === 0
  elements.checkoutForm.hidden = count === 0
  elements.orderItems.innerHTML = cart.map((line) => {
    const item = menuItems.find((entry) => entry.id === line.id)
    return `<article class="order-line"><img src="https://images.unsplash.com/${item.image}?auto=format&amp;fit=crop&amp;w=160&amp;q=75" alt="" /><div class="order-line-copy"><h3>${item.name}</h3><span>${money.format(item.price)} each</span><div class="quantity-control"><button type="button" data-change="-1" data-id="${item.id}" aria-label="Remove one ${item.name}">−</button><span>${line.quantity}</span><button type="button" data-change="1" data-id="${item.id}" aria-label="Add one ${item.name}">+</button></div></div><strong>${money.format(item.price * line.quantity)}</strong></article>`
  }).join('')
  elements.subtotal.textContent = money.format(subtotal)
}

function showToast(message) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  toast.classList.add('is-visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600)
}

function setRestaurantDetails() {
  const [latitude, longitude] = restaurantConfig.coordinates
  const address = restaurantConfig.address
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${latitude},${longitude}`)}`
  document.querySelector('#address-text').textContent = address
  document.querySelector('#map-address').textContent = address
  document.querySelector('#directions-link').href = directions
  document.querySelector('#map-directions').href = directions
  const phoneLink = document.querySelector('#phone-link')
  phoneLink.textContent = restaurantConfig.phone
  phoneLink.href = `tel:${restaurantConfig.phone.replaceAll(' ', '')}`
  const emailLink = document.querySelector('#email-link')
  emailLink.textContent = restaurantConfig.email
  emailLink.href = `mailto:${restaurantConfig.email}`
  document.querySelector('#contact-whatsapp').href = `https://wa.me/${restaurantConfig.whatsapp}?text=${encodeURIComponent(`Hello ${restaurantConfig.name}!`)}`
  document.querySelector('#hours-list').innerHTML = restaurantConfig.hours.map(([day, time]) => `<li><span>${day}</span><span>${time}</span></li>`).join('')
  document.querySelector('#year').textContent = new Date().getFullYear()
}

function initializeMap() {
  const container = document.querySelector('#restaurant-map')
  if (!window.L) {
    container.innerHTML = '<p class="map-fallback">The interactive map needs an internet connection. Use the directions link below to find us.</p>'
    return
  }
  map = L.map(container, { scrollWheelZoom: false, attributionControl: false }).setView(restaurantConfig.coordinates, 15)
  attributionControl = L.control.attribution({ prefix: '' }).addTo(map).addAttribution(mapThemes.light.attribution)
  tileLayer = L.tileLayer(mapThemes.light.url, { maxZoom: 19 }).addTo(map)
  L.marker(restaurantConfig.coordinates).addTo(map).bindPopup(`<strong>${restaurantConfig.name}</strong><br>${restaurantConfig.address}`).openPopup()
  window.setTimeout(() => map.invalidateSize(), 100)
}

elements.categoryList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]')
  if (!button) return
  activeCategory = button.dataset.category
  renderCategories()
  renderMenu()
})
elements.menuSearch.addEventListener('input', renderMenu)
elements.menuGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]')
  if (button) addToCart(button.dataset.add)
})
elements.cartTrigger.addEventListener('click', () => elements.orderDialog.showModal())
document.querySelector('#close-order').addEventListener('click', () => elements.orderDialog.close())
document.querySelector('#browse-menu').addEventListener('click', () => {
  elements.orderDialog.close()
  document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' })
})
elements.orderItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-change]')
  if (button) changeQuantity(button.dataset.id, Number(button.dataset.change))
})
elements.orderDialog.addEventListener('click', (event) => {
  if (event.target === elements.orderDialog) elements.orderDialog.close()
})
elements.checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault()
  if (!cart.length) return
  const formData = new FormData(elements.checkoutForm)
  const lines = cart.map((line) => {
    const item = menuItems.find((entry) => entry.id === line.id)
    return `${line.quantity} x ${item.name} — ${money.format(item.price * line.quantity)}`
  })
  const total = cart.reduce((sum, line) => sum + menuItems.find((item) => item.id === line.id).price * line.quantity, 0)
  const message = [`Hello ${restaurantConfig.name}! I'd like to place an order:`, '', ...lines, '', `Subtotal: ${money.format(total)}`, '', `Name: ${formData.get('name')}`, `Phone: ${formData.get('phone')}`, `Notes: ${formData.get('notes') || 'None'}`].join('\n')
  window.open(`https://wa.me/${restaurantConfig.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
})
document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault()
  const message = document.querySelector('#contact-message').value.trim()
  window.location.href = `mailto:${restaurantConfig.email}?subject=${encodeURIComponent(`A note for ${restaurantConfig.name}`)}&body=${encodeURIComponent(message)}`
})
document.querySelector('#map-theme').addEventListener('change', (event) => {
  document.querySelector('#restaurant-map').classList.toggle('is-map-dark', event.target.value === 'dark')
  if (!map || !tileLayer) return
  const theme = mapThemes[event.target.value]
  tileLayer.setUrl(theme.url)
  attributionControl.removeAttribution(mapThemes[activeMapTheme].attribution)
  attributionControl.addAttribution(theme.attribution)
  activeMapTheme = event.target.value
})

renderCategories()
renderMenu()
renderCart()
setRestaurantDetails()
initializeMap()