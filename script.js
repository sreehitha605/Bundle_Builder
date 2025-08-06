const toggleButtons = document.querySelectorAll(".toggle-btn");
const selectedList = document.getElementById("selected-list");
const subtotalEl = document.getElementById("subtotal");
const discountEl = document.getElementById("discount");
const cartBtn = document.getElementById("add-to-cart");

let selectedProducts = [];

toggleButtons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product");
    const id = card.dataset.id;
    const title = card.dataset.title;
    const price = parseFloat(card.dataset.price);
    const image = card.dataset.image;

    const exists = selectedProducts.find(p => p.id === id);

    if (exists) {
      selectedProducts = selectedProducts.filter(p => p.id !== id);
      button.classList.remove("selected");
      button.innerText = "Add to Bundle";
    } else {
      selectedProducts.push({ id, title, price, image, quantity: 1 });
      button.classList.add("selected");
      button.innerHTML = `Added to Bundle <img src="assets/icons/Check.svg" alt="Added" class="icon-small" />`;
    }

    renderSidebar();
  });
});

function renderSidebar() {
  selectedList.innerHTML = "";

  let subtotal = 0;

  selectedProducts.forEach(product => {
    subtotal += product.price * product.quantity;

    const li = document.createElement("li");
    li.classList.add("sidebar-item");
    li.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <div class="item-info">
        <span class="item-title">${product.title}</span>
        <div class="item-controls">
          <button class="qty-btn decrease" data-id="${product.id}">-</button>
          <span class="qty">${product.quantity}</span>
          <button class="qty-btn increase" data-id="${product.id}">+</button>
        </div>
      </div>
      <span class="price">$${(product.price * product.quantity).toFixed(2)}</span>
      <button class="remove-btn" data-id="${product.id}">
        <img src="assets/icons/Trash.svg" alt="Remove" />
      </button>
    `;
    selectedList.appendChild(li);
  });

  const discount = selectedProducts.length >= 1 ? subtotal * 0.3 : 0;
  const total = subtotal - discount;

  discountEl.textContent = discount.toFixed(2);
  subtotalEl.textContent = total.toFixed(2);
  cartBtn.disabled = selectedProducts.length < 3;

  addSidebarListeners();
}

function addSidebarListeners() {
  document.querySelectorAll(".increase").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const product = selectedProducts.find(p => p.id === id);
      if (product) {
        product.quantity++;
        renderSidebar();
      }
    });
  });

  document.querySelectorAll(".decrease").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const product = selectedProducts.find(p => p.id === id);
      if (product.quantity > 1) {
        product.quantity--;
      } else {
        selectedProducts = selectedProducts.filter(p => p.id !== id);
        resetToggleButton(id);
      }
      renderSidebar();
    });
  });

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      selectedProducts = selectedProducts.filter(p => p.id !== id);
      resetToggleButton(id);
      renderSidebar();
    });
  });
}

function resetToggleButton(id) {
  toggleButtons.forEach(button => {
    const product = button.closest(".product");
    if (product.dataset.id === id) {
      button.classList.remove("selected");
      button.innerHTML = `Add to Bundle <img src="assets/icons/Plus.svg" alt="Add" class="icon-small" />`;
    }
  });
}






 

