const products = [
  { id: 1, name: "Шашлычный набор Premium", price: 17500, image: "img/shashl1.jfif", description: "Премиальный шашлычный набор ручной работы для любителей мяса!" },
  { id: 2, name: "Шашлычный набор Classic", price: 10000, image: "img/shashl2.jfif", description: "Классический шашлычный набор ручной работы, подойдет каждому!" },
  { id: 3, name: "Шашлычный набор LUX", price: 23000, image: "img/shashl3.jfif", description: "Шашлычный набор ручной работы для настоящих мужчин, в качестве идеального подарка!" },
  { id: 4, name: "Финка ФСБ", price: 9500, image: "img/fsb.jfif", description: "Подарок для сотрудника ФСБ, коллекционный нож." },
  { id: 5, name: "Кортик МВД", price: 45000, image: "img/mvd.jfif", description: "Отличный подарок для сотрудников МВД, который запомнится на всю жизнь." },
  { id: 6, name: "Кинжал", price: 17000, image: "img/kinzhal.jfif", description: "Идеальный подарок для мужчин, кинжал который будет украшать ваш дом." },
  { id: 7, name: "Blow F92", price: 35000, image: "img/oxol1.jfif", description: "Подарочый набор!Сигнальный пистолет, не наносит увечий, калибр 9мм, РАЗРЕШЕНИЕ ДЛЯ ПОКУПКИ НЕ ТРЕБУЕТСЯ." },
  { id: 8, name: "Blow TR 7", price: 25000, image: "img/oxol2.jfif", description: "Сигнальный пистолет, не наносит увечий, калибр 9мм, РАЗРЕШЕНИЕ ДЛЯ ПОКУПКИ НЕ ТРЕБУЕТСЯ." },
  { id: 9, name: "Беретта", price: 25000, image: "img/oxol3.jfif", description: "Сигнальный пистолет, не наносит увечий, калибр 9мм, РАЗРЕШЕНИЕ ДЛЯ ПОКУПКИ НЕ ТРЕБУЕТСЯ." }
];

var content = document.getElementById("content");
var modal = document.getElementById("modal");

var cart = JSON.parse(localStorage.getItem("cart")) || [];
var currentProduct = null;

/* количество товара */
function updateCartInfo() {
  let count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").innerText = count;
}

/* каталог */
function showCatalog() {
  content.innerHTML = '<h2>Каталог товаров</h2><div class="catalog"></div>';
  let grid = document.querySelector(".catalog");

  products.forEach(p => {
    grid.innerHTML += `
      <div class="product" onclick="openModal(${p.id})">
        <img src="${p.image}">
        <h3>${p.name} — ${p.price.toLocaleString()}₽</h3>
      </div>`;
  });
}

/* мод окно */
function openModal(id) {
  currentProduct = products.find(p => p.id === id);

  document.getElementById("modal-title").innerText =
    `${currentProduct.name} — ${currentProduct.price.toLocaleString()}₽`;

  document.getElementById("modal-image").src = currentProduct.image;
  document.getElementById("modal-description").innerText = currentProduct.description;

  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

/* добавление в корзину */
function addToCart() {
  let item = cart.find(i => i.id === currentProduct.id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ ...currentProduct, qty: 1 });
  }

  saveCart();
  closeModal();
  alert("Товар добавлен в корзину");
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartInfo();
}

/* корзина */
function showCart() {
  if (cart.length === 0) {
    content.innerHTML = "<h2>Корзина пуста</h2>";
    return;
  }

  let total = 0;
  content.innerHTML = "<h2>Корзина</h2>";

  cart.forEach((item, index) => {
    let sum = item.price * item.qty;
    total += sum;

    content.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>${item.price.toLocaleString()}₽ × ${item.qty} = <b>${sum.toLocaleString()}₽</b></p>

        <button onclick="changeQty(${index}, -1)">−</button>
        <button onclick="changeQty(${index}, 1)">+</button>
        <button onclick="removeFromCart(${index})">Удалить</button>
      </div>`;
  });

  content.innerHTML += `
    <h3>Итого товаров: ${cart.reduce((s, i) => s + i.qty, 0)}</h3>
    <h2>Сумма: ${total.toLocaleString()}₽</h2>

    <button class="cart-btn" onclick="showOrderForm()">Оформить заказ</button>
  `;
}

/* добавить или убрать товар */
function changeQty(index, delta) {
  cart[index].qty += delta;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  showCart();
}

/* удаление с корзины */
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  showCart();
}

/* оформление заказа*/
function showOrderForm() {
  content.innerHTML = `
    <h2>Оформление заказа</h2>
    <input placeholder="ФИО" id="name"><br><br>
    <input placeholder="Телефон" id="phone"><br><br>
    <input placeholder="Email" id="email"><br><br>
    <button class="cart-btn" onclick="submitOrder()">Отправить заказ</button>
  `;
}

/* проверка данных покупателя */
function submitOrder() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;

  if (!name || !phone) {
    alert("Заполните обязательные поля!");
    return;
  }

  alert("Заказ оформлен! Мы свяжемся с вами.");

  cart = [];
  saveCart();
  showCatalog();
}

/* связаться с нами */
function showContacts() {
  content.innerHTML = `
    <h2>Контакты</h2>
    <p>Telegram: @A090KK26</p>
    <p>Email: nozhiweytt@gmail.com</p>
    <p>Телефон: +7(905)090-09-09</p>`;
}

/* закрытие мод окна */
window.onclick = function (e) {
  if (e.target === modal) closeModal();
};

updateCartInfo();
showCatalog();
