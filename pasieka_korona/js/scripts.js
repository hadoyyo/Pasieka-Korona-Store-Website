var myModal = new bootstrap.Modal(document.getElementById('myModal'));
var addedToCartModal = new bootstrap.Modal(document.getElementById('addedToCartModal'));

// Fullscreen Lightbox
function openFullscreenImage(imgSrc) {
  let lightbox = document.getElementById('fullscreen-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'fullscreen-lightbox';
    lightbox.innerHTML = `
      <span class="lightbox-close">&times;</span>
      <img class="lightbox-img" src="" alt="Fullscreen image">
    `;
    document.body.appendChild(lightbox);
    
    lightbox.addEventListener('click', function(e) {
      if (e.target !== lightbox.querySelector('.lightbox-img')) {
        lightbox.classList.remove('active');
        setTimeout(() => lightbox.style.display = 'none', 300);
      }
    });
  }
  
  const img = lightbox.querySelector('.lightbox-img');
  img.src = imgSrc;
  lightbox.style.display = 'flex';
  setTimeout(() => lightbox.classList.add('active'), 10);
}

// Scroll Reveal Animations for Subpages
document.addEventListener("DOMContentLoaded", function() {
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length > 0) {
    var revealObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, {
      root: null,
      rootMargin: "0px",
      threshold: 0.15
    });
    reveals.forEach(function(reveal) {
      revealObserver.observe(reveal);
    });
  }
});

document.querySelectorAll('[data-custom-toggle="modal"]').forEach(function(button) {
  button.addEventListener('click', function() {
    var name = this.getAttribute('data-article-name');
    var price = this.getAttribute('data-article-price');
    var weight = this.getAttribute('data-article-weight');
    var description = this.getAttribute('data-article-description');
    var imageSrc = this.getAttribute('data-article-image');

    document.getElementById('articleName').textContent = name;
    document.getElementById('articlePrice').textContent = price + " zł";
    document.getElementById('articleWeight').textContent = weight;
    document.getElementById('articleDescription').textContent = description;
    document.getElementById('articleImage').setAttribute('src', imageSrc);

    myModal.show();
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const cartCountElement = document.getElementById('cartCount');
  
  function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const totalItems = cart.reduce((total, product) => total + product.quantity, 0);
      cartCountElement.innerText = totalItems;
  }

  document.querySelectorAll('.add-to-cart').forEach(button => {
      button.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          const cardBtn = button.closest('[data-custom-toggle="modal"]');
          const productName = cardBtn.getAttribute('data-article-name');
          const productPrice = parseFloat(cardBtn.getAttribute('data-article-price'));
          const productWeight = cardBtn.getAttribute('data-article-weight');
          const quantity = 1;
          addToCart(productName, productPrice, productWeight, quantity);
      });
  });

  document.getElementById('addToCartBtn').addEventListener('click', () => {
      const productName = document.getElementById('articleName').innerText;
      const productPrice = parseFloat(document.getElementById('articlePrice').innerText.replace(' zł', ''));
      const productWeight = document.getElementById('articleWeight').innerText;
      const quantity = parseInt(document.getElementById('quantityInput').value);
      addToCart(productName, productPrice, productWeight, quantity);
  });

  function addToCart(name, price, weight, quantity) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = cart.findIndex(product => product.name === name);
    
    if (quantity > 0) {
        quantity = quantity;
    }
    else
    {
      quantity = 1;
    }

    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += quantity;
    } else {
        cart.push({ name, price, weight, quantity });
    }

      localStorage.setItem('cart', JSON.stringify(cart));
      
  myModal.hide();
  addedToCartModal.show();
  updateCartCount();
  }

  function calculateTotalPrice() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalPrice = 0;
    let discountedTotalPrice = 0;
  
    let cheapestProductWith7Items = null;
    cart.forEach(product => {
      if (product.quantity>= 7) {
        if (!cheapestProductWith7Items || product.price < cheapestProductWith7Items.price) {
          cheapestProductWith7Items = product;
        }
      }
    });
  
    cart.forEach(product => {
      let productTotalPrice = product.price * product.quantity;
      let productDiscountedPrice = productTotalPrice;
  
      if (product === cheapestProductWith7Items && product.quantity >= 7) {
        productDiscountedPrice = product.price * (product.quantity-1);
      }
  
      totalPrice += productTotalPrice;
      discountedTotalPrice += productDiscountedPrice;
    });
  
    return {
      totalPrice: totalPrice,
      discountedTotalPrice: discountedTotalPrice
    };
  }

  updateCartCount();

  document.querySelectorAll('[data-bs-toggle="modal"]').forEach(button => {
      button.addEventListener('click', () => {
          const productName = button.getAttribute('data-article-name');
          const productPrice = button.getAttribute('data-article-price');
          const productWeight = button.getAttribute('data-article-weight');
          const productDescription = button.getAttribute('data-article-description');
          const productImage = button.getAttribute('data-article-image');

          document.getElementById('articleName').innerText = productName;
          document.getElementById('articlePrice').innerText = `${productPrice} zł`;
          document.getElementById('articleWeight').innerText = productWeight;
          document.getElementById('articleDescription').innerText = productDescription;
          document.getElementById('articleImage').src = productImage;
      });
  });
});

document.addEventListener('DOMContentLoaded', () => {

  function updateFreeHoneyProgress(total) {
    const threshold = 250;
    const progressBar = document.getElementById("freeHoneyProgress");
    const text = document.getElementById("freeHoneyText");

    if (!progressBar || !text) return;

    let percentage = (total / threshold) * 100;
    if (percentage > 100) percentage = 100;

    progressBar.style.width = percentage + "%";

    if (total >= threshold) {
        text.innerHTML = "Otrzymasz darmowy miód kremowany!";
        progressBar.classList.remove("bg-warning");
        progressBar.classList.add("bg-success");
    } else {
        const remaining = (threshold - total).toFixed(2);
        text.innerHTML = "Brakuje " + remaining + " zł";
        progressBar.classList.remove("bg-success");
        progressBar.classList.add("bg-warning");
    }
}

  function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContentsElement = document.getElementById('cartContents');
    const totalPriceElement = document.getElementById('totalPrice');
    const emptyCartMessageElement = document.getElementById('emptyCartMessage');
    const cartTableContainerElement = document.getElementById('cartTableContainer');
    const paymentEnableElement = document.getElementById('paymentEnable');
    const person = JSON.parse(localStorage.getItem('person'));
  
    cartContentsElement.innerHTML = '';
    let totalPrice = 0;
    let discountedTotalPrice = 0;
  
    let cheapestProductWith7Items = null;
    cart.forEach(product => {
      if (product.quantity >= 7) {
        if (!cheapestProductWith7Items || product.price < cheapestProductWith7Items.price) {
          cheapestProductWith7Items = product;
        }
      }
    });
  
    if (cart.length === 0) {
      emptyCartMessageElement.style.display = 'block';
      cartTableContainerElement.style.display = 'none';
      paymentEnableElement.style.display = 'none';
    } else {
      emptyCartMessageElement.style.display = 'none';
      cartTableContainerElement.style.display = 'block';
  
      cart.forEach((product, index) => {
        let productTotalPrice = product.price * product.quantity;
        let productDiscountedPrice = productTotalPrice;
  
        if (product === cheapestProductWith7Items && product.quantity >= 7) {
          productDiscountedPrice = product.price * (product.quantity-1);
        }
  
        totalPrice += productTotalPrice;
        discountedTotalPrice += productDiscountedPrice;
  
        const row = document.createElement('tr');
        row.innerHTML = `
          <td class="text-center">${product.name}</td>
          <td class="text-center" id="th-secondary">${product.weight}</td>
          <td class="text-center">
            <div class="quantity-controls" style="white-space: nowrap;">
              <button class="btn btn-sm btn-outline-secondary cart-amount-btn detail-hidden" style="width: 25px; height: 25px; padding: 0;" onclick="increaseQuantity(${index})">+</button>
              <span>${product.quantity}</span>
              <button class="btn btn-sm btn-outline-secondary cart-amount-btn detail-hidden" style="width: 25px; height: 25px; padding: 0;" onclick="decreaseQuantity(${index})">-</button>
            </div>
          </td>
          <td class="text-center" id="th-secondary" style="white-space: nowrap;">${product.price.toFixed(2)} zł</td>
          <td class="text-center">
            ${product.quantity >= 7 && product === cheapestProductWith7Items ? `<del style="white-space: nowrap;">${productTotalPrice.toFixed(2)} zł</del> ${productDiscountedPrice.toFixed(2)} zł` : `${productTotalPrice.toFixed(2)} zł`}
          </td>
          <td class="text-center detail-hidden">
            <button class="btn btn-sm btn-outline-danger align-items-center" onclick="removeFromCart(${index})">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
                <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
              </svg>
            </button>
          </td>
        `;
        cartContentsElement.appendChild(row);
      });
  
      if (discountedTotalPrice !== totalPrice) {
        totalPriceElement.innerHTML = `<del>${totalPrice.toFixed(2)} zł</del> <span class="color-yellow">${discountedTotalPrice.toFixed(2)} zł</span>`;
      } else {
        totalPriceElement.innerText = totalPrice.toFixed(2)+" zł";
      }
      updateFreeHoneyProgress(discountedTotalPrice);
    }
  }

    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((total, product) => total + product.quantity, 0);
        const cartCountElement = document.getElementById('cartCount');
        if (cartCountElement) {
            cartCountElement.innerText = totalItems;
        }
    }

    window.increaseQuantity = function(index) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart[index].quantity += 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
    }

    window.decreaseQuantity = function(index) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            cart.splice(index, 1);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
    }

    window.removeFromCart = function(index) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
    }

    updateCartCount();
    updateCartDisplay();
});

document.getElementById('quantityInput').addEventListener('keydown', function (e) {
  if (e.key === '-' || e.key === 'e' || e.key === 'E') {
      e.preventDefault();
  }
});

document.getElementById('quantityInput').addEventListener('input', function (e) {
  e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

"use strict";

const API = "a1c768c791c9e554744dc433ab9d1ecd";

const dayEl = document.querySelector(".default_day");
const dateEl = document.querySelector(".default_date");
const btnEl = document.querySelector(".btn_search");
const inputEl = document.querySelector(".input_field");

const iconsContainer = document.querySelector(".icons");
const dayInfoEl = document.querySelector(".day_info");
const listContentEl = document.querySelector(".list_content ul");

const days = [
  "Niedziela",
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota",
];

const day = new Date();
const dayName = days[day.getDay()];
dayEl.textContent = dayName;

let month = day.toLocaleString("default", { month: "long" });
let date = day.getDate();
let year = day.getFullYear();

console.log();
dateEl.textContent = date + " " + month + " " + year;

btnEl.addEventListener("click", (e) => {
  e.preventDefault();

  if (inputEl.value !== "") {
    const Search = inputEl.value;
    inputEl.value = "";
    findLocation(Search);
  } else {
    console.log("Please Enter City or Country Name");
  }
});

async function findLocation(name) {
  iconsContainer.innerHTML = "";
  dayInfoEl.innerHTML = "";
  listContentEl.innerHTML = "";
  try {
    const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API}&lang=pl`;
    const data = await fetch(API_URL);
    const result = await data.json();
    console.log(result);

    if (result.cod !== "404") {
      const ImageContent = displayImageContent(result);

      const rightSide = rightSideContent(result);

      displayForeCast(result.coord.lat, result.coord.lon);

      setTimeout(() => {
        iconsContainer.insertAdjacentHTML("afterbegin", ImageContent);
        iconsContainer.classList.add("fadeIn");
        dayInfoEl.insertAdjacentHTML("afterbegin", rightSide);
      }, 1500);
    } else {
      const message = `<h2 class="weather_temp">${result.cod}</h2>
      <h3 class="cloudtxt">${result.message}</h3>`;
      iconsContainer.insertAdjacentHTML("afterbegin", message);
    }
  } catch (error) {}
}

function displayImageContent(data) {
  return `<img src="https://openweathermap.org/img/wn/${
    data.weather[0].icon
  }@4x.png" alt="" />
    <h2 class="weather_temp">${Math.round(data.main.temp - 275.15)}°C</h2>
    <h3 class="cloudtxt">${data.weather[0].description}</h3>`;
}

function rightSideContent(result) {
  return `<div class="content">
          <p class="title">Miejscowość</p>
          <span class="value">${result.name}</span>
        </div>
        <div class="content">
          <p class="title">Temperatura</p>
          <span class="value">${Math.round(result.main.temp - 275.15)}°C</span>
        </div>
        <div class="content">
          <p class="title">Wilgotność</p>
          <span class="value">${result.main.humidity}%</span>
        </div>
        <div class="content">
          <p class="title">Prędkość wiatru</p>
          <span class="value">${result.wind.speed} Km/h</span>
        </div>`;
}

async function displayForeCast(lat, long) {
  const ForeCast_API = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${long}&appid=${API}`;
  const data = await fetch(ForeCast_API);
  const result = await data.json();
  const uniqeForeCastDays = [];
  const daysForecast = result.list.filter((forecast) => {
    const forecastDate = new Date(forecast.dt_txt).getDate();
    if (!uniqeForeCastDays.includes(forecastDate)) {
      return uniqeForeCastDays.push(forecastDate);
    }
  });
  console.log(daysForecast);

  daysForecast.forEach((content, indx) => {
    if (indx <= 3) {
      listContentEl.insertAdjacentHTML("afterbegin", forecast(content));
    }
  });
}

function forecast(frContent) {
  const day = new Date(frContent.dt_txt);
  const dayName = days[day.getDay()];
  const splitDay = dayName.split("", 3);
  const joinDay = splitDay.join("");


  return `<li>
  <img src="https://openweathermap.org/img/wn/${
    frContent.weather[0].icon
  }@2x.png" />
  <span>${joinDay}</span>
  <span class="day_temp">${Math.round(frContent.main.temp - 275.15)}°C</span>
</li>`;
}
window.addEventListener("DOMContentLoaded", () => {
    findLocation("Warszawa");
  });

function validateForm() {
    var imieInput = document.getElementById("imie");
    var imieValue = imieInput.value.trim();
    var imieError = document.getElementById("imieError");
  
    var nazwiskoInput = document.getElementById("nazwisko");
    var nazwiskoValue = nazwiskoInput.value.trim();
    var nazwiskoError = document.getElementById("nazwiskoError");
  
    var ulicaInput = document.getElementById("ulica");
    var ulicaValue = ulicaInput.value.trim();
    var ulicaError = document.getElementById("ulicaError");
  
    var miejscowoscInput = document.getElementById("miejscowosc");
    var miejscowoscValue = miejscowoscInput.value.trim();
    var miejscowoscError = document.getElementById("miejscowoscError");
  
    var numerBudynkuInput = document.getElementById("numerBudynku");
    var numerBudynkuValue = numerBudynkuInput.value.trim();
    var numerBudynkuError = document.getElementById("numerBudynkuError");
  
    var kodPocztowyInput = document.getElementById("kodPocztowy");
    var kodPocztowyValue = kodPocztowyInput.value.trim();
    var kodPocztowyError = document.getElementById("kodPocztowyError");
  
    var telefonInput = document.getElementById("telefon");
    var telefonValue = telefonInput.value.trim();
    var telefonError = document.getElementById("telefonError");
  
    var emailInput = document.getElementById("email");
    var emailValue = emailInput.value.trim();
    var emailError = document.getElementById("emailError");
  
    var provinceInput = document.getElementById("province");
    var provinceValue = provinceInput.value;
    var provinceError = document.getElementById("provinceError");
  
    var dostawaInput = document.querySelector('input[name="dostawa"]:checked');
    var dostawaValue = dostawaInput ? dostawaInput.value : "";
    var dostawaError = document.getElementById("dostawaError");
  
    var zgodaInput = document.getElementById("zgoda");
    var zgodaChecked = zgodaInput.checked;
    var zgodaError = document.getElementById("zgodaError");

    var regulaminInput = document.getElementById("regulamin");
    var regulaminChecked = regulaminInput.checked;
    var regulaminError = document.getElementById("regulaminError");
  
    var isValid = true;
  
    var isPickup = dostawaInput && dostawaInput.id === 'Odbiór osobisty';
    var isInPost = dostawaInput && dostawaInput.id === 'Paczkomat InPost';

    var paczkomatNumerInput = document.getElementById("paczkomatNumer");
    var paczkomatNumerValue = paczkomatNumerInput ? paczkomatNumerInput.value.trim() : "";
    var paczkomatNumerError = document.getElementById("paczkomatNumerError");

    if (!/^[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]{1,}$/u.test(imieValue)) {
      imieError.textContent = "Imię musi zaczynać się z wielkiej litery i mieć minimum 2 znaki.";
      isValid = false;
    } else {
      imieError.textContent = "";
    }
  
    if (!/^[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]{1,}(-[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]{1,})?$/u.test(nazwiskoValue)) {
      nazwiskoError.textContent = "Nazwisko musi zaczynać się z wielkiej litery, mieć minimum 2 znaki i może być dwuczłonowe.";
      isValid = false;
    } else {
      nazwiskoError.textContent = "";
    }

    if (!isPickup && !isInPost) {
      if (!/^[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+(?: [A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+)*$/u.test(ulicaValue)) {
        ulicaError.textContent = "Ulica musi zaczynać się z wielkiej litery i mieć minimum 2 znaki.";
        isValid = false;
      } else {
        ulicaError.textContent = "";
      }

      if (!/^\d+[a-zA-Z]?$/.test(numerBudynkuValue)) {
        numerBudynkuError.textContent = "Numer budynku musi być liczbą i może zawierać literę.";
        isValid = false;
      } else {
        numerBudynkuError.textContent = "";
      }

      if (!/^[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+(?:[\s-][A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+)*$/u.test(miejscowoscValue)) {
        miejscowoscError.textContent = "Miejscowość musi zaczynać się z wielkiej litery i mieć minimum 2 znaki.";
        isValid = false;
      } else {
        miejscowoscError.textContent = "";
      }

      if (!/^\d{2}-\d{3}$/.test(kodPocztowyValue)) {
        kodPocztowyError.textContent = "Kod pocztowy musi mieć format XX-XXX.";
        isValid = false;
      } else {
        kodPocztowyError.textContent = "";
      }

      if (provinceValue === "") {
        provinceError.textContent = "Wybierz województwo.";
        isValid = false;
      } else {
        provinceError.textContent = "";
      }
    } else {
      ulicaError.textContent = "";
      numerBudynkuError.textContent = "";
      miejscowoscError.textContent = "";
      kodPocztowyError.textContent = "";
      provinceError.textContent = "";
    }
  
    if (!/^\d{9}$/.test(telefonValue)) {
      telefonError.textContent = "Telefon musi mieć 9 cyfr.";
      isValid = false;
    } else {
      telefonError.textContent = "";
    }
  
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      emailError.textContent = "Wprowadź poprawny e-mail.";
      isValid = false;
    } else {
      emailError.textContent = "";
    }
  
    if (!dostawaValue) {
      dostawaError.textContent = "Wybierz metodę dostawy.";
      isValid = false;
    } else {
      dostawaError.textContent = "";
    }

    if (isInPost) {
      var cartCheck = JSON.parse(localStorage.getItem('cart')) || [];
      var weightCheckKg = 0;
      cartCheck.forEach(function(item) {
        var w = item.weight ? item.weight.trim().toLowerCase() : '0 g';
        var parts = w.split(/\s+/);
        var val = parseFloat(parts[0].replace(',', '.'));
        if (isNaN(val)) val = 0;
        var unit = parts[1] || 'g';
        if (unit === 'g') val = val / 1000;
        weightCheckKg += val * item.quantity;
      });

      if (weightCheckKg > 20) {
        dostawaError.textContent = "Paczkomat InPost jest dostępny tylko dla zamówień o wadze do 20 kg. Wybierz inną metodę dostawy.";
        isValid = false;
      }
    }

    if (isInPost) {
      var paczkomatTypRadio = document.querySelector('input[name="paczkomatTyp"]:checked');
      var paczkomatTyp = paczkomatTypRadio ? paczkomatTypRadio.value : 'kod';

      if (paczkomatTyp === 'kod') {
        if (paczkomatNumerValue.length < 4) {
          paczkomatNumerError.textContent = "Podaj prawidłowy kod Paczkomatu (min. 4 znaki).";
          isValid = false;
        } else {
          paczkomatNumerError.textContent = "";
        }
      } else {
        var pUlica = document.getElementById("paczkomatUlica") ? document.getElementById("paczkomatUlica").value.trim() : "";
        var pNrBudynku = document.getElementById("paczkomatNrBudynku") ? document.getElementById("paczkomatNrBudynku").value.trim() : "";
        var pMiejscowosc = document.getElementById("paczkomatMiejscowosc") ? document.getElementById("paczkomatMiejscowosc").value.trim() : "";
        var pKodPocztowy = document.getElementById("paczkomatKodPocztowy") ? document.getElementById("paczkomatKodPocztowy").value.trim() : "";

        if (!/^[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+(?: [A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+)*$/u.test(pUlica)) {
          paczkomatNumerError.textContent = "Ulica musi zaczynać się z wielkiej litery i mieć minimum 2 znaki.";
          isValid = false;
        } else if (!/^\d+[a-zA-Z]?$/.test(pNrBudynku)) {
          paczkomatNumerError.textContent = "Numer budynku musi być liczbą i może zawierać literę.";
          isValid = false;
        } else if (!/^[A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+(?:[\s-][A-ZŻŹĆĘŚĄÓŁ][a-zżźćńółęąś]+)*$/u.test(pMiejscowosc)) {
          paczkomatNumerError.textContent = "Miejscowość musi zaczynać się z wielkiej litery i mieć minimum 2 znaki.";
          isValid = false;
        } else if (!/^\d{2}-\d{3}$/.test(pKodPocztowy)) {
          paczkomatNumerError.textContent = "Kod pocztowy musi mieć format XX-XXX.";
          isValid = false;
        } else {
          paczkomatNumerError.textContent = "";
        }
      }
    } else {
      if (paczkomatNumerError) paczkomatNumerError.textContent = "";
    }
  
    if (!zgodaChecked) {
      zgodaError.textContent = "Musisz wyrazić zgodę na przetwarzanie danych.";
      isValid = false;
    } else {
      zgodaError.textContent = "";
    }

    if (!regulaminChecked) {
      regulaminError.textContent = "Musisz zaakceptować regulamin.";
      isValid = false;
    } else {
      regulaminError.textContent = "";
    }
  
    if (isValid) {
      var imie = document.getElementById('imie').value;
      var nazwisko = document.getElementById('nazwisko').value;
      var ulica = document.getElementById('ulica').value;
      var numerBudynku = document.getElementById('numerBudynku').value;
      var numerLokalu = document.getElementById('numerLokalu').value;
      var province = document.getElementById('province').value;
      var miejscowosc = document.getElementById('miejscowosc').value;
      var kodPocztowy = document.getElementById('kodPocztowy').value;
      var telefon = document.getElementById('telefon').value;
      var email = document.getElementById('email').value;

      // Calculate DPD shipping cost based on cart weight
      var cart = JSON.parse(localStorage.getItem('cart')) || [];
      var totalWeightKg = 0;
      cart.forEach(function(item) {
        var w = item.weight ? item.weight.trim().toLowerCase() : '0 g';
        var parts = w.split(/\s+/);
        var val = parseFloat(parts[0].replace(',', '.'));
        if (isNaN(val)) val = 0;
        var unit = parts[1] || 'g';
        if (unit === 'g') val = val / 1000;
        totalWeightKg += val * item.quantity;
      });
      var dostawca = dostawaInput ? dostawaInput.id : 'DPD';
      var deliveryCost = 0;

      if (dostawca === 'DPD') {
        if (totalWeightKg <= 1) deliveryCost = 14;
        else if (totalWeightKg <= 5) deliveryCost = 18;
        else if (totalWeightKg <= 15) deliveryCost = 25;
        else if (totalWeightKg <= 30) deliveryCost = 30;
        else if (totalWeightKg <= 40) deliveryCost = 60;
        else deliveryCost = 90;
      } else if (dostawca === 'Paczkomat InPost') {
        if (totalWeightKg <= 5) deliveryCost = 18;
        else deliveryCost = 20;
      }

      var paczkomatNumer = '';
      var paczkomatTyp = 'kod';
      var paczkomatUlica = '';
      var paczkomatNrBudynku = '';
      var paczkomatMiejscowosc = '';
      var paczkomatKodPocztowy = '';

      if (dostawca === 'Paczkomat InPost') {
        var paczkomatTypRadio = document.querySelector('input[name="paczkomatTyp"]:checked');
        paczkomatTyp = paczkomatTypRadio ? paczkomatTypRadio.value : 'kod';
        if (paczkomatTyp === 'kod') {
          paczkomatNumer = document.getElementById('paczkomatNumer') ? document.getElementById('paczkomatNumer').value.trim() : '';
        } else {
          paczkomatUlica = document.getElementById('paczkomatUlica') ? document.getElementById('paczkomatUlica').value.trim() : '';
          paczkomatNrBudynku = document.getElementById('paczkomatNrBudynku') ? document.getElementById('paczkomatNrBudynku').value.trim() : '';
          paczkomatMiejscowosc = document.getElementById('paczkomatMiejscowosc') ? document.getElementById('paczkomatMiejscowosc').value.trim() : '';
          paczkomatKodPocztowy = document.getElementById('paczkomatKodPocztowy') ? document.getElementById('paczkomatKodPocztowy').value.trim() : '';
          paczkomatNumer = `ul. ${paczkomatUlica} ${paczkomatNrBudynku}, ${paczkomatKodPocztowy} ${paczkomatMiejscowosc}`;
        }
      }

      var person = {
          imie: imie,
          nazwisko: nazwisko,
          ulica: ulica,
          numerBudynku: numerBudynku,
          numerLokalu: numerLokalu,
          province: province,
          miejscowosc: miejscowosc,
          kodPocztowy: kodPocztowy,
          telefon: telefon,
          email: email,
          deliveryCost: deliveryCost.toFixed(2),
          dostawca: dostawca,
          paczkomatTyp: paczkomatTyp,
          paczkomatNumer: paczkomatNumer,
          paczkomatUlica: paczkomatUlica,
          paczkomatNrBudynku: paczkomatNrBudynku,
          paczkomatMiejscowosc: paczkomatMiejscowosc,
          paczkomatKodPocztowy: paczkomatKodPocztowy,
      };

      localStorage.setItem('person', JSON.stringify(person));
    
      window.location.href = 'payment.html';
    }
    
    return isValid;
}

function generateOrderCode() {

  const person = JSON.parse(localStorage.getItem('person'));

  if (!person) {
    console.error("Brak danych osoby w localStorage.");
    return;
  }

  const firstLetterOfFirstName = person.imie.charAt(0).toUpperCase();
  const firstLetterOfLastName = person.nazwisko.charAt(0).toUpperCase();

  const date = new Date();

  const day = date.getDate().toString().padStart(2, '0');

  const month = (date.getMonth() + 1).toString().padStart(2, '0');

  const year = date.getFullYear().toString().slice(-2);

  const randomChars = generateRandomChars(2);

  const orderCode = `${firstLetterOfFirstName}${firstLetterOfLastName}${day}${month}${year}${randomChars}`;
  
  localStorage.setItem('orderCode', orderCode);
}

function generateRandomChars(length) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';

  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return result;
}

function confirmation() {
  document.addEventListener('DOMContentLoaded', function() {
      const orderCode = localStorage.getItem('orderCode');

      const savedDeliveryData = localStorage.getItem('person');
      const deliveryData = JSON.parse(savedDeliveryData);

      const savedCartData = localStorage.getItem('cart');
      const cartData = JSON.parse(savedCartData);

      function formatCartContents(cartItems) {
          let cartText = 'Produkt | Waga | Ilość | Cena | Łączna cena\n';
          cartItems.forEach(item => {
              cartText += `${item.produkt} | ${item.waga} | ${item.ilosc} | ${item.cena} | ${item.lacznaCena}\n`;
          });
          return cartText;
      }

      const cartContents = formatCartContents(cartData);

      const form = document.createElement('form');
      form.action = "mailto:hubertj10.pl@gmail.com";
      form.method = 'POST';

      const subject = document.createElement('input');
      subject.type = 'hidden';
      subject.name = 'subject';
      subject.value = `Zamówienie ${orderCode}`;
      form.appendChild(subject);

      const cartInput = document.createElement('input');
      cartInput.type = 'hidden';
      cartInput.name = 'description';
      cartInput.value = cartContents;
      form.appendChild(cartInput);

      const emailInput = document.createElement('input');
      emailInput.type = 'hidden';
      emailInput.name = 'email';
      emailInput.value = deliveryData.email;
      form.appendChild(emailInput);

      document.body.appendChild(form);
      form.submit();
  });
}

function savePaymentMethod() {
  var paymentMethod;

  var radios = document.getElementsByName('paymentMethod');

  for (var i = 0; i < radios.length; i++) {
      if (radios[i].checked) {
          paymentMethod = radios[i].value;
          break;
      }
  }

  if (paymentMethod) {
      var person = JSON.parse(localStorage.getItem('person')) || {};

      person.paymentMethod = paymentMethod;

      localStorage.setItem('person', JSON.stringify(person));
  }
}

function executeGenerateAndRedirect() {
  savePaymentMethod();
  generateOrderCode();
  confirmation();
  location.href = 'thankyou.html';
}
