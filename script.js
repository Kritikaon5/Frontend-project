const hotelList = document.getElementById("hotelList");
const countText = document.getElementById("countText");

const searchInput = document.getElementById("searchInput");
const citySelect = document.getElementById("citySelect");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const sortSelect = document.getElementById("sortSelect");

const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");

const API_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

async function getHotels() {
  hotelList.innerHTML = `<div class="message">Loading hotels...</div>`;

  let url = API_URL + "?limit=30";

  if (searchInput.value.trim() !== "") {
    url += `&search=${searchInput.value.trim()}`;
  }

  if (citySelect.value !== "") {
    url += `&location=${citySelect.value}`;
  }

  if (minPrice.value !== "") {
    url += `&min_price=${minPrice.value}`;
  }

  if (maxPrice.value !== "") {
    url += `&max_price=${maxPrice.value}`;
  }

  if (sortSelect.value !== "") {
    url += `&order_by=${sortSelect.value}`;
  }

  try {
    const response = await fetch(url);
    const result = await response.json();

    showHotels(result.data || []);
  } catch (error) {
    hotelList.innerHTML = `<div class="message">Something went wrong. Please try again.</div>`;
    countText.innerText = "API error";
  }
}

function showHotels(hotels) {
  hotelList.innerHTML = "";

  if (hotels.length === 0) {
    hotelList.innerHTML = `<div class="message">No hotels found.</div>`;
    countText.innerText = "0 hotels found";
    return;
  }

  countText.innerText = `${hotels.length} hotels showing`;

  hotels.forEach((hotel) => {
    const card = document.createElement("div");
    card.className = "hotel-card";

    card.innerHTML = `
      <img src="${hotel.thumbnail}" alt="${hotel.name}">
      <div class="hotel-info">
        <h3>${hotel.name}</h3>
        <p class="location">📍 ${hotel.location}</p>
        <p class="desc">${hotel.description}</p>
        <div class="card-bottom">
          <p class="price">₹${Math.round(Number(hotel.price))}</p>
          <p class="rating">⭐ ${hotel.rating}</p>
        </div>
      </div>
    `;

    hotelList.appendChild(card);
  });
}

searchBtn.addEventListener("click", getHotels);

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  citySelect.value = "";
  minPrice.value = "";
  maxPrice.value = "";
  sortSelect.value = "";
  getHotels();
});

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    getHotels();
  }
});

getHotels();
