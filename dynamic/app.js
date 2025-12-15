"use strict";

// --- Data ---
const PRODUCTS = [
  { id: 1, title: "Wireless Headphones", owner: "Apex Store", price: 59.99, image: "Wireless-Headphones.jpg" },
  { id: 2, title: "Mechanical Keyboard", owner: "Tech Hub", price: 89.5, image: "Mechanical-Keyboard.jpg" },
  { id: 3, title: "Smart Watch Pro", owner: "Apex Store", price: 129.0, image: "Smart-Watch-Pro.jpg" },
  { id: 4, title: "USB-C Dock Station", owner: "Office Gear", price: 74.25, image: "USB-C-Dock-Station.jpg" },
  { id: 5, title: "4K Monitor 27-inch", owner: "Tech Hub", price: 249.99, image: "4K-Monitor-27-inch.jpg" },
  { id: 6, title: "Ergonomic Chair", owner: "Office Gear", price: 199.0, image: "Ergonomic-Chair.jpg" },
];

// --- DOM ---
const searchInput = document.getElementById("searchInput");
const ownerSelect = document.getElementById("ownerSelect");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const applyFilters = document.getElementById("applyFilters");
const resetFilters = document.getElementById("resetFilters");

const productCard = document.getElementById("productCard");
const productImage = document.getElementById("productImage");
const productTitle = document.getElementById("productTitle");
const productOwner = document.getElementById("productOwner");
const productPrice = document.getElementById("productPrice");
const badgeOwner = document.getElementById("badgeOwner");
const indexLabel = document.getElementById("indexLabel");
const resultCount = document.getElementById("resultCount");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const randomBtn = document.getElementById("randomBtn");

// --- State ---
let filtered = [...PRODUCTS];
let currentIndex = 0;

// Init
populateOwnersDropdown();
render();

// create dropdown options for owners in filter
function populateOwnersDropdown() {
  const owners = uniqueOwners(PRODUCTS);
  owners.forEach(owner => {
    const opt = document.createElement("option");
    opt.value = owner;
    opt.textContent = owner;
    ownerSelect.appendChild(opt);
  });
}

// create array for dropdown options for owners in filter
function uniqueOwners(items) {
  return Array.from(new Set(items.map(p => p.owner))).sort();
}

// run the product viewer section
function render() {
  resultCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

  // enable or disable "prev,next,random" buttons depends on product's number
  setNavDisabledState();

  // if no data, run the animation and set no data in card
  if (filtered.length === 0) {
    animateCardUpdate(() => {
      productImage.src = "";
      productImage.alt = "";
      badgeOwner.textContent = "No results";
      productTitle.textContent = "No product found";
      productOwner.textContent = "—";
      productPrice.textContent = "—";
      indexLabel.textContent = "0 / 0";
    });
    return;
  }

  clampIndex();
  const currentProduct = filtered[currentIndex];

  // if data, run the animation and set data in card
  animateCardUpdate(() => {
    productImage.src = `/assets/images/${currentProduct.image}`;
    productImage.alt = "product image";
    badgeOwner.textContent = currentProduct.owner;
    productTitle.textContent = currentProduct.title;
    productOwner.textContent = currentProduct.owner;
    productPrice.textContent = formatPrice(currentProduct.price);
    indexLabel.textContent = `${currentIndex + 1} / ${filtered.length}`;
  });
}

// create price to show on ui
function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

// controlling the buttons ability depends on product's number
function setNavDisabledState() {
  prevBtn.disabled = filtered.length <= 1;
  nextBtn.disabled = filtered.length <= 1;
  randomBtn.disabled = filtered.length <= 1;
  
  prevBtn.style.opacity = prevBtn.disabled ? 0.5 : 1;
  nextBtn.style.opacity = nextBtn.disabled ? 0.5 : 1;
  randomBtn.style.opacity = randomBtn.disabled ? 0.5 : 1;
}

// makeing the prev and next buttons as a loop
function clampIndex() {
  if (filtered.length === 0) {
    currentIndex = 0;
    return;
  }
  if (currentIndex < 0) currentIndex = filtered.length - 1;
  if (currentIndex >= filtered.length) currentIndex = 0;
}

// run animation and put the data in the card
function animateCardUpdate(updateCardData) {
  // enter animation
  productCard.classList.add("anim-out");
  setTimeout(() => {
    // put the new data on the card while animate
    updateCardData();
    // exit animation
    productCard.classList.remove("anim-out");
  }, 170);
}

function applyAllFilters() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const owner = ownerSelect.value;
  const min = minPrice.value === "" ? null : Number(minPrice.value);
  const max = maxPrice.value === "" ? null : Number(maxPrice.value);

  filtered = PRODUCTS.filter(p => {
    const matchesSearch =
      searchValue === "" ||
      p.title.toLowerCase().includes(searchValue) ||
      p.owner.toLowerCase().includes(searchValue);

    const matchesOwner = owner === "all" || p.owner === owner;

    const matchesMin = min === null || p.price >= min;
    const matchesMax = max === null || p.price <= max;

    return matchesSearch && matchesOwner && matchesMin && matchesMax;
  });

  currentIndex = 0;
  render();
}

function resetAllFilters() {
  searchInput.value = "";
  ownerSelect.value = "all";
  minPrice.value = "";
  maxPrice.value = "";
  filtered = [...PRODUCTS];
  currentIndex = 0;
  render();
}

// --- Navigation ---
function nextProduct() {
  if (filtered.length === 0) return;
  currentIndex += 1;
  if (currentIndex >= filtered.length) currentIndex = 0;
  render();
}

function prevProduct() {
  if (filtered.length === 0) return;
  currentIndex -= 1;
  if (currentIndex < 0) currentIndex = filtered.length - 1;
  render();
}

function randomProduct() {
  if (filtered.length === 0) return;
  if (filtered.length === 1) return;
  let next = currentIndex;
  while (next === currentIndex) {
    next = Math.floor(Math.random() * filtered.length);
  }
  currentIndex = next;
  render();
}

// --- Events ---
nextBtn.addEventListener("click", nextProduct);
prevBtn.addEventListener("click", prevProduct);
randomBtn.addEventListener("click", randomProduct);

applyFilters.addEventListener("click", applyAllFilters);
resetFilters.addEventListener("click", resetAllFilters);

// Enter key applies filters
[searchInput, ownerSelect, minPrice, maxPrice].forEach(el => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") applyAllFilters();
  });
});
