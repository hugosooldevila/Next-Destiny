import {
  initUI,
  initSearch,
  showScreen,
  changeLanguage,
  renderLanguageOptions,
  renderRes,
  renderContinent,
  renderDestination,
  renderFavorites
} from "./ui.js";

import {
  createContinentData,
  createDestinationData,
  mockSearchContinent,
  mockSearchDestination,
  mockTextSearch
} from "./api.js";

/**
 * handleSearch(value):
 * Runs every time the user types in the search input.
 * - If the text has 2+ characters, it searches destinations (mock).
 * - Then it renders the results list (autocomplete).
 * - If the text is too short, it clears the results.
 */
function handleSearch(value) {
  let value_clean = value.trim().toLowerCase();

  if (value_clean.length >= 2) {
    console.log(`New value detected: ${value}`);

    // Mock search for autocomplete
    let res = mockTextSearch(value_clean);

    if (res.length === 0) {
      console.log(`No results found`);
      renderRes([]);
    } else {
        console.log("esto es la respuesta", res)
        renderRes(res);
    }
    } else {
    // Hide/clear results when input is too short
        renderRes([]);
    }
}

/**
 * Global state variables:
 * Used to remember the last selected continent and destination.
 */
let selected_continent;
let selected_destination;

/**
 * handleOptionclick(option_selected):
 * Triggered when the user clicks an autocomplete option.
 * - Finds the destination in the mock catalog.
 * - Switches to destination screen.
 * - Renders destination data.
 */
function handleOptionclick(option_selected) {
  let catalogo = mockSearchDestination(option_selected);
  console.log("este es el catalogo", catalogo)  
  showScreen("destination");
  let destination_id = option_selected.trim().toLowerCase();
  catalogo = catalogo[0]

  // NOTE: Here catalogo is an array, but renderDestination expects an object in other calls.
  // This might work depending on how renderDestination is implemented.
  renderDestination(option_selected, catalogo, destination_id);
}

/**
 * handleContinentClick(continent):
 * Triggered when the user clicks a continent card.
 * - Saves the selected continent.
 * - Loads destinations for that continent (mock).
 * - Switches to continent screen.
 * - Renders all destinations of that continent.
 */
function handleContinentClick(continent) {
  selected_continent = continent.trim().toLowerCase();

  // Real API version (disabled):
  // let catalogo = await createContinentData(selected_continent)

  // Mock version:
  let catalogo = mockSearchContinent(selected_continent);

  showScreen("continent");
  renderContinent(continent, catalogo);
}

/**
 * handleBackClick():
 * Triggered when the user presses "back" from continent screen to main screen.
 */
function handleBackClick() {
  showScreen("main");
}

/**
 * handleDestinationClick(destination, continent, country):
 * Triggered when the user clicks a destination card inside a continent.
 * - Saves the selected destination.
 * - Loads the destination data (mock).
 * - Switches to destination screen.
 * - Renders the destination details.
 */
function handleDestinationClick(destination, continent, country) {
  selected_destination = destination;

  continent = continent.trim().toLowerCase();
  let destination_id = destination.trim().toLowerCase();

  // Real API version (disabled):
  // let catalogo = await createDestinationData(continent, destination, country)

  // Mock version:
  let catalogo = mockSearchDestination(selected_destination);
  catalogo = catalogo[0];

  showScreen("destination");
  renderDestination(selected_destination, catalogo, destination_id);
}

/**
 * handleContinentReturn(continent):
 * Triggered when the user presses "back" from destination screen to continent screen.
 * - Reloads the continent catalog (mock).
 * - Switches back to continent screen.
 */
function handleContinentReturn(continent) {
  let catalogo = mockSearchContinent(continent);

  showScreen("continent");
  renderContinent(continent, catalogo);
}

/**
 * handleFavoritesClick(data_to_add):
 * Triggered when the user clicks the favorite button on destination screen.
 * - Finds the destination by city name.
 * - Extracts the destination id.
 * - Adds/removes it from favorites list using renderFavorites().
 */
function handleFavoritesClick(data_to_add) {
  console.log(data_to_add);

  let catalogo = mockSearchDestination(data_to_add);
  console.log(catalogo);

  catalogo = catalogo[0].id;
  renderFavorites(catalogo);
}

/**
 * handleFavoritesCardClick(destination_data):
 * Triggered when the user clicks a favorite card.
 * - Loads destination data (mock).
 * - Switches to destination screen.
 * - Renders destination details.
 */
function handleFavoritesCardClick(destination_data) {
  let catalogo = mockSearchDestination(destination_data);
  catalogo = catalogo[0];

  showScreen("destination");
  renderDestination(destination_data, catalogo);
}

/**
 * handleLanguageClick():
 * Triggered when the user clicks the language selector button.
 * - Shows/hides the dropdown with language options.
 */
function handleLanguageClick() {
  renderLanguageOptions();
}

/**
 * handleLanguageChange(lan):
 * Triggered when the user selects a language from the dropdown.
 * - Updates the UI texts using translations array.
 */
function handleLanguageChange(lan) {
  changeLanguage(lan);
}

/**
 * initUI(...):
 * Initializes all UI event listeners and connects them to handler functions.
 */
initUI({
  onLanguageClick: handleLanguageClick,
  onLanguageChange: handleLanguageChange,
  onOptionClick: handleOptionclick,
  onContinentClick: handleContinentClick,
  onReturnClick: handleBackClick,
  onDestinationClick: handleDestinationClick,
  onContinentReturnClick: handleContinentReturn,
  onFavoritesClick: handleFavoritesClick,
  onFavoritesCardClick: handleFavoritesCardClick
});

/**
 * initSearch(handleSearch):
 * Initializes the search input listener.
 * Every time the user types, handleSearch() runs.
 */
initSearch(handleSearch);

/**
 * Start screen:
 * When the app loads, show the main screen.
 */
showScreen("main");

/**
 * Note:
 * The project was adapted to work with mock data because of API usage limits.
 */
