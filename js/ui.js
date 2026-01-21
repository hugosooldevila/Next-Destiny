/* 
  Import mock data + translations:
  - mockSearchDestination(): gets a destination object by id (mock version)
  - travelQuotes: array of random travel quotes (used in destination screen)
  - translations: dictionary of UI text in EN/ES/NO
*/
import { mockSearchDestination, travelQuotes, translations } from "./api.js";

/* ===========================
   DOM REFERENCES (Header)
   =========================== */

// App logo (all screens)
const logo = document.getElementsByClassName("logo-header");

// Search input (main screen)
const btn_search = document.getElementById("btn-search");
const txt_search = document.getElementById("txt-search");

// Language dropdown elements (all screens)
const slc_lang = document.querySelectorAll(".language");
const lan_btn = document.querySelectorAll(".row-lan");
const results_lan = document.querySelectorAll(".results-box-lan");
const en_btn = document.querySelectorAll(".EN");
const es_btn = document.querySelectorAll(".ES");
const no_btn = document.querySelectorAll(".NO");

/* ===========================
   DOM REFERENCES (Translations)
   These are the elements that change when user selects a language.
   =========================== */

// ===== MAIN SCREEN =====
const txtSearch = document.getElementById("txt-search");
const ttlBest = document.getElementById("ttl-best");

// Continent titles (MAIN screen)
const continentTitles = document.querySelectorAll("#main-screen .continent-ttl");

// ===== CONTINENT SCREEN =====
const continentTtl = document.getElementById("continent-ttl");

// ===== DESTINATION SCREEN =====
const destinationTtl = document.getElementById("destination-ttl");

// Feature titles (Destination screen)
const lifecostsTtl = document.getElementById("lifecosts-ttl");
const paymentTtl = document.getElementById("payment-ttl");
const rentTtl = document.getElementById("rent-ttl");
const weatherTtl = document.getElementById("weather-ttl");
const languageTtl = document.getElementById("language-ttl");
const populationTtl = document.getElementById("population-ttl");
const securityTtl = document.getElementById("security-ttl");
const taxesTtl = document.getElementById("taxes-ttl");
const holidaysTtl = document.getElementById("holidays-ttl");

// Language dropdown (3 screens)
const rowLanButtons = document.querySelectorAll(".row-lan");
const lanResultsBoxes = document.querySelectorAll(".results-box-lan");
const lanLists = document.querySelectorAll(".results-list-lan");

// Options inside dropdown (EN / ES / NO)
const lanOptionEN = document.querySelectorAll(".results-list-lan .EN");
const lanOptionES = document.querySelectorAll(".results-list-lan .ES");
const lanOptionNO = document.querySelectorAll(".results-list-lan .NO");

/* ===========================
   DOM REFERENCES (Screens + UI)
   =========================== */

// Main screen elements
const main_screen = document.getElementById("main-screen");
const results_box = document.getElementById("results-box");
const results_list = document.getElementById("results-list");

// Continent buttons (main screen)
const europe_opt = document.getElementById("EUROPE");
const africa_opt = document.getElementById("AFRICA");
const asia_opt = document.getElementById("ASIA");
const north_america_opt = document.getElementById("NORTH-AMERICA");
const south_america_opt = document.getElementById("SOUTH-AMERICA");
const oceania_opt = document.getElementById("OCEANIA");

// Favorites container (main screen)
const best_box_container = document.getElementById("best-box-container");

// Continent screen elements
const continent_screen = document.getElementById("continent-screen");
const continent_ttl = document.getElementById("continent-ttl");
const btn_back_main = document.getElementById("return-from-continent");
const destination_container = document.getElementById("destinations-box-container");

// Destination screen elements
const destination_screen = document.getElementById("destination-screen");
const btn_back_continent = document.getElementById("return-from-destination");
const destination_ttl = document.getElementById("destination-ttl");

// Hero section
const destination_hero = document.getElementById("destination-hero");
const destination_hero_img = document.getElementById("destination-hero-img");
const destination_hero_city = document.getElementById("destination-hero-city");
const destination_hero_continent = document.getElementById("destination-hero-continent");

// Favorite buttons (destination screen)
const destination_btn_fav = document.getElementById("destination-btn-fav");
const destination_btn_fav_clicked = document.getElementById("destination-btn-fav-clicked");

// Description section
const destination_descrpition = document.getElementById("destination-description");
const description_ttl = document.getElementById("description-ttl");
const description_body = document.getElementById("description-body");

// Features values (destination screen)
const feature_lifecosts = document.getElementById("feature-lifecosts");
const feature_payment = document.getElementById("feature-payment");
const feature_rent = document.getElementById("feature-rent");
const feature_weather = document.getElementById("feature-weather");
const feature_language = document.getElementById("feature-language");
const feature_population = document.getElementById("feature-population");
const feature_security = document.getElementById("feature-security");
const feature_taxes = document.getElementById("feature-taxes");
const feature_holidays = document.getElementById("feature-holidays");

/* ===========================
   RENDER FUNCTIONS
   These functions update the UI based on data.
   =========================== */

/**
 * Renders search results inside the dropdown list (main screen).
 * - If there are no results, it hides the results box.
 * - If there are results, it creates <li> items dynamically.
 */
export function renderRes(respuesta) {
  if (respuesta.length == 0) {
    results_box.classList.add("hide");
  } else {
    results_box.classList.remove("hide");
    results_list.innerHTML = "";
    respuesta.forEach(opcion => {
      let opcion_lista = document.createElement("LI");
      opcion_lista.textContent = opcion;
      opcion_lista.dataset.name = opcion; // used later when clicking a result
      results_list.appendChild(opcion_lista);
    });
  }
}

/**
 * Shows/hides the language dropdown on all screens.
 * It toggles the class "hide" on each language results box.
 */
export function renderLanguageOptions() {
  results_lan.forEach((opt) => {
    opt.classList.toggle("hide");
  });
}

/**
 * Changes the UI language (EN / ES / NO).
 * - Hides the dropdown after selecting.
 * - Uses the "translations" array to update placeholders and textContent.
 */
export function changeLanguage(lan) {
  console.log(lan);

  // Hide language dropdown
  results_lan.forEach((opt) => {
    opt.classList.add("hide");
  });

  console.log("Idioma seleccionado:", lan);

  // Helper function to translate by key
  function t(key) {
    const item = translations.find(obj => obj.key === key);
    if (!item) return "";
    return item[lan];
  }

  // Main screen texts
  txtSearch.placeholder = t("search_placeholder");
  ttlBest.textContent = t("favorites_title");

  // Continent names
  continentTitles.forEach((el) => {
    const id = el.textContent.trim();

    if (id === "EUROPE") el.textContent = t("continent_EUROPE");
    if (id === "AFRICA") el.textContent = t("continent_AFRICA");
    if (id === "ASIA") el.textContent = t("continent_ASIA");
    if (id === "NORTH-AMERICA") el.textContent = t("continent_NORTH_AMERICA");
    if (id === "SOUTH-AMERICA") el.textContent = t("continent_SOUTH_AMERICA");
    if (id === "OCEANIA") el.textContent = t("continent_OCEANIA");
  });

  // Destination feature titles
  lifecostsTtl.textContent = t("feature_cappuccino");
  paymentTtl.textContent = t("feature_income");
  rentTtl.textContent = t("feature_rent");
  weatherTtl.textContent = t("feature_temperature");
  languageTtl.textContent = t("feature_language");
  populationTtl.textContent = t("feature_population");
  securityTtl.textContent = t("feature_security");
  taxesTtl.textContent = t("feature_taxes");
  holidaysTtl.textContent = t("feature_currency");

  // Language dropdown option labels
  lanOptionEN.forEach(el => el.textContent = t("language_EN"));
  lanOptionES.forEach(el => el.textContent = t("language_ES"));
  lanOptionNO.forEach(el => el.textContent = t("language_NO"));
}

/**
 * Initializes the search input listener.
 * It calls the "handleSearch" callback every time the user types.
 */
export function initSearch(handleSearch) {
  txt_search.addEventListener("input", (ev) => {
    handleSearch(ev.target.value);
  });
}

/**
 * Switches between the 3 screens (main / continent / destination).
 * It hides all screens first, then shows only the selected one.
 */
export function showScreen(newScreen) {
  main_screen.classList.add("hidden");
  continent_screen.classList.add("hidden");
  destination_screen.classList.add("hidden");

  if (newScreen == "main") {
    main_screen.classList.remove("hidden");
  } else if (newScreen == "continent") {
    continent_screen.classList.remove("hidden");
  } else if (newScreen == "destination") {
    destination_screen.classList.remove("hidden");
  }
}

/**
 * Renders the continent screen with destination cards.
 * It creates a grid of destinations using the "catalogo" array.
 */
export function renderContinent(selected_continent, catalogo) {
  destination_container.innerHTML = "";
  continent_ttl.textContent = selected_continent;

  catalogo.forEach(destination => {
    let dest_box_container = document.createElement("div");
    dest_box_container.id = destination.cityName;
    dest_box_container.classList.add("destination-opt");

    // Save data in dataset so we can use it later when clicking
    dest_box_container.dataset.id = selected_continent;
    dest_box_container.dataset.class = destination.country;
    dest_box_container.dataset.name = destination.cityName;

    let dest_img = document.createElement("img");
    dest_img.classList.add("city-img");
    dest_img.src = "images/DESTINATION/HERO.jpg";

    let dest_name = document.createElement("h4");
    dest_name.classList.add("city-ttl");
    dest_name.textContent = destination.cityName;

    dest_box_container.appendChild(dest_img);
    dest_box_container.appendChild(dest_name);
    destination_container.appendChild(dest_box_container);
  });
}

/**
 * Checks if a destination is already inside favorites_list.
 * It updates the favorite icon state (clicked / not clicked).
 */
function verificationFav(destino) {
  let index = favorites_list.indexOf(destino);

  console.log("esta es la lista de favoritos: ", favorites_list);
  console.log("y esto el id del que acabas de pulsar: ", destino);

  if (index == -1) {
    destination_btn_fav.classList.remove("hide");
    destination_btn_fav_clicked.classList.add("hide");
  } else {
    destination_btn_fav.classList.add("hide");
    destination_btn_fav_clicked.classList.remove("hide");
  }
}

/**
 * Renders the destination screen with full details:
 * - random travel quote
 * - destination header info
 * - features values
 */
export function renderDestination(selected_destination, catalogo, destination_id) {
  let sentence = travelQuotes[Math.floor(Math.random() * travelQuotes.length)];

  verificationFav(destination_id);

  destination_ttl.textContent = selected_destination;
  destination_ttl.dataset.id = catalogo.continent;

  destination_hero_continent.textContent = `${catalogo.continent} - ${catalogo.country}`;
  destination_hero_city.textContent = catalogo.cityName;

  description_ttl.textContent = sentence.author;
  description_body.textContent = sentence.quote;

  feature_lifecosts.textContent = catalogo.features.lifeCosts;
  feature_payment.textContent = catalogo.features.income;
  feature_rent.textContent = catalogo.features.rent;
  feature_weather.textContent = catalogo.features.weather;
  feature_language.textContent = catalogo.features.language;
  feature_population.textContent = catalogo.features.population;
  feature_security.textContent = catalogo.features.security;
  feature_taxes.textContent = catalogo.features.taxes;
  feature_holidays.textContent = catalogo.features.divisa;
}

/**
 * Updates the favorites section in the main screen.
 * It rebuilds all favorite cards from the favorites_list array.
 */
function updateFavorites(favorites_list) {
  best_box_container.innerHTML = "";
  console.log(favorites_list);

  favorites_list.forEach(favoriteId => {
    let favorite = mockSearchDestination(favoriteId);
    favorite = favorite[0];

    let favorite_dest_container = document.createElement("div");
    favorite_dest_container.classList.add("favorite-dest-container");
    favorite_dest_container.id = favorite.name;

    // Save destination data in dataset for clicks
    favorite_dest_container.dataset.id = favorite.id;
    favorite_dest_container.dataset.name = favorite.cityName;

    let favorite_img = document.createElement("img");
    favorite_img.classList.add("favorite-img");
    favorite_img.src = "images/DESTINATION/HERO.jpg";

    let favorite_city = document.createElement("h4");
    favorite_city.classList.add("favorite-city");
    favorite_city.textContent = favorite.cityName;

    let favorite_continent = document.createElement("h3");
    favorite_continent.classList.add("favorite-continent");
    favorite_continent.textContent = `${favorite.continent} - ${favorite.country}`;

    let favorite_btn_fav_clicked = document.createElement("img");
    favorite_btn_fav_clicked.classList.add("favorite-btn-fav-clicked");
    favorite_btn_fav_clicked.src = "images/DESTINATION/btn_fav_clicked.png";

    favorite_dest_container.append(
      favorite_img,
      favorite_city,
      favorite_continent,
      favorite_btn_fav_clicked
    );

    best_box_container.appendChild(favorite_dest_container);
  });
}

/* ===========================
   FAVORITES STATE
   =========================== */

// Stores the list of favorite destination IDs
const favorites_list = [];

/**
 * Adds/removes a destination from favorites.
 * - If it's not inside favorites_list → adds it
 * - If it exists → removes it
 * Then updates the favorites UI.
 */
export function renderFavorites(destino_to_add) {
  let index = favorites_list.indexOf(destino_to_add);

  if (index == -1) {
    favorites_list.push(destino_to_add);
    destination_btn_fav.classList.add("hide");
    destination_btn_fav_clicked.classList.remove("hide");
  } else {
    favorites_list.splice(index, 1);
    destination_btn_fav.classList.remove("hide");
    destination_btn_fav_clicked.classList.add("hide");
  }

  updateFavorites(favorites_list);
}

/* ===========================
   UI INITIALIZATION (Events)
   This function connects the UI with main.js logic using callbacks.
   =========================== */

/**
 * Initializes all UI event listeners and connects them to callbacks.
 * The callbacks are passed from main.js, so UI stays separated from logic.
 */
export function initUI({
  onLanguageChange,
  onLanguageClick,
  onOptionClick,
  onContinentClick,
  onReturnClick,
  onDestinationClick,
  onContinentReturnClick,
  onFavoritesClick,
  onFavoritesCardClick
}) {
  console.log(lan_btn);

  // Open/close language dropdown
  lan_btn.forEach((btn) => {
    btn.addEventListener("click", () => {
      onLanguageClick();
    });
  });

  // Select language option (EN / ES / NO)
  results_lan.forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      console.log(ev.target.classList);

      if (ev.target.classList.contains("ES")) onLanguageChange("ES");
      if (ev.target.classList.contains("EN")) onLanguageChange("EN");
      if (ev.target.classList.contains("NO")) onLanguageChange("NO");
    });
  });

  // Click on search result option
  results_list.addEventListener("click", (ev) => {
    const li = ev.target.closest("li");
    if (!li) return;
    onOptionClick(li.dataset.name);
  });

  // Continent navigation
  europe_opt.addEventListener("click", () => onContinentClick("EUROPE"));
  africa_opt.addEventListener("click", () => onContinentClick("AFRICA"));
  asia_opt.addEventListener("click", () => onContinentClick("ASIA"));
  north_america_opt.addEventListener("click", () => onContinentClick("NORTH-AMERICA"));
  south_america_opt.addEventListener("click", () => onContinentClick("SOUTH-AMERICA"));
  oceania_opt.addEventListener("click", () => onContinentClick("OCEANIA"));

  // Back button (continent -> main)
  btn_back_main.addEventListener("click", () => {
    onReturnClick();
  });

  // Click on destination card (continent screen)
  destination_container.addEventListener("click", (ev) => {
    const card = ev.target.closest(".destination-opt");
    if (!card) return;
    onDestinationClick(card.dataset.name, card.dataset.id, card.dataset.class);
  });

  // Back button (destination -> continent)
  btn_back_continent.addEventListener("click", () => {
    let data = destination_ttl;
    onContinentReturnClick(data.dataset.id);
  });

  // Add/remove favorite from destination screen
  destination_btn_fav.addEventListener("click", () => {
    let data = destination_hero_city;
    if (!data) console.log("no se a encontrado el archivo");
    onFavoritesClick(data.textContent);
  });

  destination_btn_fav_clicked.addEventListener("click", () => {
    let data = destination_hero_city;
    if (!data) console.log("no se a encontrado el archivo");
    onFavoritesClick(data.textContent);
  });

  // Favorites section interactions (main screen)
  best_box_container.addEventListener("click", (ev) => {
    const card = ev.target.closest(".favorite-dest-container");
    if (!card) return;

    // If user clicks the heart icon → remove favorite
    if (ev.target.classList.contains("favorite-btn-fav-clicked")) {
      onFavoritesClick(card.dataset.name);
      return;
    }

    // If user clicks the card → open destination
    onFavoritesCardClick(card.dataset.name);
  });
}
