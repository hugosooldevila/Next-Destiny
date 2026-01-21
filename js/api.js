/* ===========================
   STATIC DATA (Mock content)
   =========================== */

/**
 * travelQuotes:
 * Array of travel quotes used in the destination screen.
 * Each quote has:
 * - quote: the sentence
 * - author: who said it
 * 
 * In the app, one quote is selected randomly to show a motivational message.
 */
export const travelQuotes = [
  { quote: "Travel makes one modest. You see what a tiny place you occupy in the world.", author: "Gustave Flaubert" },
  { quote: "The world is a book, and those who do not travel read only one page.", author: "Saint Augustine" },
  { quote: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
  { quote: "Travel far enough, you meet yourself.", author: "David Mitchell" },
  { quote: "Life is either a daring adventure or nothing at all.", author: "Helen Keller" },
  { quote: "Wherever you go becomes a part of you somehow.", author: "Anita Desai" },
  { quote: "We travel not to escape life, but for life not to escape us.", author: "Anonymous" },
  { quote: "Once a year, go someplace you’ve never been before.", author: "Dalai Lama" },
  { quote: "Travel is the only thing you buy that makes you richer.", author: "Anonymous" },
  { quote: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { quote: "To travel is to discover that everyone is wrong about other countries.", author: "Aldous Huxley" },
  { quote: "A journey is best measured in friends, rather than miles.", author: "Tim Cahill" },
  { quote: "Traveling – it leaves you speechless, then turns you into a storyteller.", author: "Ibn Battuta" },
  { quote: "The real voyage of discovery consists not in seeking new landscapes, but in having new eyes.", author: "Marcel Proust" },
  { quote: "It is not down in any map; true places never are.", author: "Herman Melville" },
  { quote: "To move, to breathe, to fly, to float, to gain all while you give.", author: "Hans Christian Andersen" },
  { quote: "Travel brings power and love back into your life.", author: "Rumi" },
  { quote: "The more I traveled the more I realized that fear makes strangers of people who should be friends.", author: "Shirley MacLaine" },
  { quote: "We wander for distraction, but we travel for fulfillment.", author: "Hilaire Belloc" },
  { quote: "Take only memories, leave only footprints.", author: "Chief Seattle" }
];

/**
 * translations:
 * Array used to translate the UI text (EN / ES / NO).
 * Each object contains:
 * - key: unique identifier for the UI text
 * - EN: English version
 * - ES: Spanish version
 * - NO: Norwegian version
 * 
 * This is used in changeLanguage() in main.js to update textContent/placeholder.
 */
export const translations = [
  {
    key: "search_placeholder",
    EN: "Look for your dreamed destination...",
    ES: "Busca tu destino soñado...",
    NO: "Søk etter din drømmedestinasjon..."
  },
  {
    key: "language_EN",
    EN: "English",
    ES: "Inglés",
    NO: "Engelsk"
  },
  {
    key: "language_ES",
    EN: "Spanish",
    ES: "Español",
    NO: "Spansk"
  },
  {
    key: "language_NO",
    EN: "Norwegian",
    ES: "Noruego",
    NO: "Norsk"
  },

  // Continents (h4 inside each continent box)
  {
    key: "continent_EUROPE",
    EN: "EUROPE",
    ES: "EUROPA",
    NO: "EUROPA"
  },
  {
    key: "continent_AFRICA",
    EN: "AFRICA",
    ES: "ÁFRICA",
    NO: "AFRIKA"
  },
  {
    key: "continent_ASIA",
    EN: "ASIA",
    ES: "ASIA",
    NO: "ASIA"
  },
  {
    key: "continent_NORTH_AMERICA",
    EN: "NORTH-AMERICA",
    ES: "NORTEAMÉRICA",
    NO: "NORD-AMERIKA"
  },
  {
    key: "continent_SOUTH_AMERICA",
    EN: "SOUTH-AMERICA",
    ES: "SUDAMÉRICA",
    NO: "SØR-AMERIKA"
  },
  {
    key: "continent_OCEANIA",
    EN: "OCEANIA",
    ES: "OCEANÍA",
    NO: "OSEANIA"
  },

  // Main favorites title
  {
    key: "favorites_title",
    EN: "YOUR FAVORITES",
    ES: "TUS FAVORITOS",
    NO: "DINE FAVORITTER"
  },

  // Destination feature titles (h2)
  {
    key: "feature_cappuccino",
    EN: "Cappuccini Price",
    ES: "Precio del capuchino",
    NO: "Cappuccino-pris"
  },
  {
    key: "feature_income",
    EN: "Avg monthly incomes",
    ES: "Ingresos mensuales medios",
    NO: "Gjennomsnittlig månedlig inntekt"
  },
  {
    key: "feature_rent",
    EN: "Avg monthly rent",
    ES: "Alquiler mensual medio",
    NO: "Gjennomsnittlig månedlig leie"
  },
  {
    key: "feature_temperature",
    EN: "Avg temperature",
    ES: "Temperatura media",
    NO: "Gjennomsnittstemperatur"
  },
  {
    key: "feature_language",
    EN: "Language",
    ES: "Idioma",
    NO: "Språk"
  },
  {
    key: "feature_population",
    EN: "Population",
    ES: "Población",
    NO: "Befolkning"
  },
  {
    key: "feature_security",
    EN: "Life security",
    ES: "Seguridad",
    NO: "Sikkerhet"
  },
  {
    key: "feature_taxes",
    EN: "Avg taxes",
    ES: "Impuestos medios",
    NO: "Gjennomsnittlige skatter"
  },
  {
    key: "feature_currency",
    EN: "Currency",
    ES: "Divisa",
    NO: "Valuta"
  }
];

/**
 * destinations:
 * Mock database of destinations grouped by continent.
 * Each destination object contains:
 * - id: unique identifier (used for searching / favorites)
 * - cityName: display name of the city
 * - country: country name
 * - continent: continent identifier (used to filter)
 * - features: object with relevant data to show in destination screen
 * 
 * NOTE: lifeCosts is being used as "cappuccino price" in your app.
 */
export const destinations = [
  // ===== EUROPE =====
  {
    id: "paris",
    cityName: "Paris",
    country: "France",
    continent: "EUROPE",
    features: {
      lifeCosts: "€3.80/$4.10",
      income: "€2,800 / month",
      rent: "€900 / month",
      weather: "18°C avg",
      language: "French",
      population: "2.1M",
      security: "High",
      taxes: "Medium",
      divisa: "EUR"
    }
  },
  {
    id: "berlin",
    cityName: "Berlin",
    country: "Germany",
    continent: "EUROPE",
    features: {
      lifeCosts: "€3.55/$3.85",
      income: "€2,600 / month",
      rent: "€750 / month",
      weather: "16°C avg",
      language: "German",
      population: "3.6M",
      security: "High",
      taxes: "Medium",
      divisa: "EUR"
    }
  },
  {
    id: "madrid",
    cityName: "Madrid",
    country: "Spain",
    continent: "EUROPE",
    features: {
      lifeCosts: "€2.20/$2.40",
      income: "€2,100 / month",
      rent: "€850 / month",
      weather: "19°C avg",
      language: "Spanish",
      population: "3.3M",
      security: "High",
      taxes: "Medium",
      divisa: "EUR"
    }
  },
  {
    id: "rome",
    cityName: "Rome",
    country: "Italy",
    continent: "EUROPE",
    features: {
      lifeCosts: "€2.00/$2.20",
      income: "€2,200 / month",
      rent: "€900 / month",
      weather: "20°C avg",
      language: "Italian",
      population: "2.8M",
      security: "Medium",
      taxes: "Medium",
      divisa: "EUR"
    }
  },
  {
    id: "amsterdam",
    cityName: "Amsterdam",
    country: "Netherlands",
    continent: "EUROPE",
    features: {
      lifeCosts: "€3.60/$3.95",
      income: "€3,000 / month",
      rent: "€1,200 / month",
      weather: "15°C avg",
      language: "Dutch",
      population: "0.9M",
      security: "High",
      taxes: "High",
      divisa: "EUR"
    }
  },
  {
    id: "lisbon",
    cityName: "Lisbon",
    country: "Portugal",
    continent: "EUROPE",
    features: {
      lifeCosts: "€2.10/$2.30",
      income: "€1,800 / month",
      rent: "€850 / month",
      weather: "20°C avg",
      language: "Portuguese",
      population: "0.5M",
      security: "High",
      taxes: "Medium",
      divisa: "EUR"
    }
  },
  {
    id: "vienna",
    cityName: "Vienna",
    country: "Austria",
    continent: "EUROPE",
    features: {
      lifeCosts: "€3.20/$3.50",
      income: "€2,900 / month",
      rent: "€950 / month",
      weather: "14°C avg",
      language: "German",
      population: "1.9M",
      security: "Very High",
      taxes: "High",
      divisa: "EUR"
    }
  },
  {
    id: "prague",
    cityName: "Prague",
    country: "Czech Republic",
    continent: "EUROPE",
    features: {
      lifeCosts: "€2.00/$2.20",
      income: "€1,700 / month",
      rent: "€700 / month",
      weather: "13°C avg",
      language: "Czech",
      population: "1.3M",
      security: "High",
      taxes: "Medium",
      divisa: "CZK"
    }
  },

  // ===== AFRICA =====
  {
    id: "cape-town",
    cityName: "Cape Town",
    country: "South Africa",
    continent: "AFRICA",
    features: {
      lifeCosts: "R35.00/$2.00",
      income: "€1,800 / month",
      rent: "€500 / month",
      weather: "20°C avg",
      language: "English",
      population: "4.6M",
      security: "Medium",
      taxes: "Low",
      divisa: "ZAR"
    }
  },
  {
    id: "cairo",
    cityName: "Cairo",
    country: "Egypt",
    continent: "AFRICA",
    features: {
      lifeCosts: "E£65/$1.50",
      income: "€900 / month",
      rent: "€300 / month",
      weather: "24°C avg",
      language: "Arabic",
      population: "10M",
      security: "Medium",
      taxes: "Low",
      divisa: "EGP"
    }
  },
  {
    id: "marrakech",
    cityName: "Marrakech",
    country: "Morocco",
    continent: "AFRICA",
    features: {
      lifeCosts: "25.00 MAD/$2.60",
      income: "€900 / month",
      rent: "€350 / month",
      weather: "22°C avg",
      language: "Arabic",
      population: "1.0M",
      security: "Medium",
      taxes: "Low",
      divisa: "MAD"
    }
  },
  {
    id: "casablanca",
    cityName: "Casablanca",
    country: "Morocco",
    continent: "AFRICA",
    features: {
      lifeCosts: "28.00 MAD/$2.90",
      income: "€1,000 / month",
      rent: "€450 / month",
      weather: "20°C avg",
      language: "Arabic",
      population: "3.7M",
      security: "Medium",
      taxes: "Low",
      divisa: "MAD"
    }
  },
  {
    id: "nairobi",
    cityName: "Nairobi",
    country: "Kenya",
    continent: "AFRICA",
    features: {
      lifeCosts: "KSh350/$2.70",
      income: "€1,000 / month",
      rent: "€400 / month",
      weather: "19°C avg",
      language: "English",
      population: "4.4M",
      security: "Medium",
      taxes: "Low",
      divisa: "KES"
    }
  },
  {
    id: "lagos",
    cityName: "Lagos",
    country: "Nigeria",
    continent: "AFRICA",
    features: {
      lifeCosts: "₦1200/$1.20",
      income: "€900 / month",
      rent: "€350 / month",
      weather: "27°C avg",
      language: "English",
      population: "14M",
      security: "Low",
      taxes: "Low",
      divisa: "NGN"
    }
  },
  {
    id: "tunis",
    cityName: "Tunis",
    country: "Tunisia",
    continent: "AFRICA",
    features: {
      lifeCosts: "3.50 DT/$1.10",
      income: "€900 / month",
      rent: "€250 / month",
      weather: "20°C avg",
      language: "Arabic",
      population: "1.1M",
      security: "Medium",
      taxes: "Low",
      divisa: "TND"
    }
  },

  // ===== ASIA =====
  {
    id: "tokyo",
    cityName: "Tokyo",
    country: "Japan",
    continent: "ASIA",
    features: {
      lifeCosts: "¥450/$3.10",
      income: "€3,000 / month",
      rent: "€850 / month",
      weather: "17°C avg",
      language: "Japanese",
      population: "13.9M",
      security: "Very High",
      taxes: "Medium",
      divisa: "JPY"
    }
  },
  {
    id: "seoul",
    cityName: "Seoul",
    country: "South Korea",
    continent: "ASIA",
    features: {
      lifeCosts: "₩5500/$4.20",
      income: "€2,700 / month",
      rent: "€900 / month",
      weather: "14°C avg",
      language: "Korean",
      population: "9.6M",
      security: "Very High",
      taxes: "Medium",
      divisa: "KRW"
    }
  },
  {
    id: "bangkok",
    cityName: "Bangkok",
    country: "Thailand",
    continent: "ASIA",
    features: {
      lifeCosts: "฿80/$2.30",
      income: "€1,500 / month",
      rent: "€450 / month",
      weather: "28°C avg",
      language: "Thai",
      population: "10.7M",
      security: "Medium",
      taxes: "Low",
      divisa: "THB"
    }
  },
  {
    id: "singapore",
    cityName: "Singapore",
    country: "Singapore",
    continent: "ASIA",
    features: {
      lifeCosts: "S$6.50/$4.80",
      income: "€4,000 / month",
      rent: "€1,800 / month",
      weather: "29°C avg",
      language: "English",
      population: "5.6M",
      security: "Very High",
      taxes: "Low",
      divisa: "SGD"
    }
  },
  {
    id: "kuala-lumpur",
    cityName: "Kuala Lumpur",
    country: "Malaysia",
    continent: "ASIA",
    features: {
      lifeCosts: "RM12/$2.60",
      income: "€1,600 / month",
      rent: "€500 / month",
      weather: "27°C avg",
      language: "Malay",
      population: "1.8M",
      security: "Medium",
      taxes: "Low",
      divisa: "MYR"
    }
  },
  {
    id: "hong-kong",
    cityName: "Hong Kong",
    country: "China",
    continent: "ASIA",
    features: {
      lifeCosts: "HK$40/$5.10",
      income: "€3,500 / month",
      rent: "€2,000 / month",
      weather: "23°C avg",
      language: "Cantonese",
      population: "7.5M",
      security: "High",
      taxes: "Low",
      divisa: "HKD"
    }
  },
  {
    id: "dubai",
    cityName: "Dubai",
    country: "United Arab Emirates",
    continent: "ASIA",
    features: {
      lifeCosts: "AED20/$5.40",
      income: "€3,800 / month",
      rent: "€1,500 / month",
      weather: "30°C avg",
      language: "Arabic",
      population: "3.5M",
      security: "High",
      taxes: "Low",
      divisa: "AED"
    }
  },

  // ===== NORTH AMERICA =====
  {
    id: "new-york",
    cityName: "New York",
    country: "USA",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "$5.00/$5.00",
      income: "€4,000 / month",
      rent: "€1,400 / month",
      weather: "15°C avg",
      language: "English",
      population: "8.5M",
      security: "Medium",
      taxes: "High",
      divisa: "USD"
    }
  },
  {
    id: "los-angeles",
    cityName: "Los Angeles",
    country: "USA",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "$5.50/$5.50",
      income: "€3,800 / month",
      rent: "€1,500 / month",
      weather: "20°C avg",
      language: "English",
      population: "4M",
      security: "Medium",
      taxes: "High",
      divisa: "USD"
    }
  },
  {
    id: "san-francisco",
    cityName: "San Francisco",
    country: "USA",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "$6.00/$6.00",
      income: "€4,500 / month",
      rent: "€2,000 / month",
      weather: "16°C avg",
      language: "English",
      population: "0.8M",
      security: "High",
      taxes: "High",
      divisa: "USD"
    }
  },
  {
    id: "toronto",
    cityName: "Toronto",
    country: "Canada",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "C$4.50/$3.30",
      income: "€3,200 / month",
      rent: "€1,400 / month",
      weather: "10°C avg",
      language: "English",
      population: "2.9M",
      security: "High",
      taxes: "High",
      divisa: "CAD"
    }
  },
  {
    id: "vancouver",
    cityName: "Vancouver",
    country: "Canada",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "C$4.80/$3.50",
      income: "€3,300 / month",
      rent: "€1,500 / month",
      weather: "12°C avg",
      language: "English",
      population: "0.7M",
      security: "High",
      taxes: "High",
      divisa: "CAD"
    }
  },
  {
    id: "mexico-city",
    cityName: "Mexico City",
    country: "Mexico",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "$60 MXN/$3.40",
      income: "€1,500 / month",
      rent: "€600 / month",
      weather: "18°C avg",
      language: "Spanish",
      population: "9.2M",
      security: "Medium",
      taxes: "Medium",
      divisa: "MXN"
    }
  },
  {
    id: "havana",
    cityName: "Havana",
    country: "Cuba",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "$2.00/$2.00",
      income: "€500 / month",
      rent: "€250 / month",
      weather: "26°C avg",
      language: "Spanish",
      population: "2.1M",
      security: "Medium",
      taxes: "Low",
      divisa: "CUP"
    }
  },

  // ===== SOUTH AMERICA =====
  {
    id: "buenos-aires",
    cityName: "Buenos Aires",
    country: "Argentina",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "$2,200/$2.50",
      income: "€1,600 / month",
      rent: "€400 / month",
      weather: "19°C avg",
      language: "Spanish",
      population: "3M",
      security: "Medium",
      taxes: "Low",
      divisa: "ARS"
    }
  },
  {
    id: "rio-de-janeiro",
    cityName: "Rio de Janeiro",
    country: "Brazil",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "R$12/$2.40",
      income: "€1,500 / month",
      rent: "€500 / month",
      weather: "25°C avg",
      language: "Portuguese",
      population: "6.7M",
      security: "Medium",
      taxes: "Low",
      divisa: "BRL"
    }
  },
  {
    id: "sao-paulo",
    cityName: "São Paulo",
    country: "Brazil",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "R$10/$2.10",
      income: "€1,600 / month",
      rent: "€550 / month",
      weather: "22°C avg",
      language: "Portuguese",
      population: "12.3M",
      security: "Medium",
      taxes: "Low",
      divisa: "BRL"
    }
  },
  {
    id: "santiago",
    cityName: "Santiago",
    country: "Chile",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "$2500 CLP/$2.70",
      income: "€1,700 / month",
      rent: "€600 / month",
      weather: "17°C avg",
      language: "Spanish",
      population: "5.6M",
      security: "High",
      taxes: "Medium",
      divisa: "CLP"
    }
  },
  {
    id: "lima",
    cityName: "Lima",
    country: "Peru",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "S/10/$2.60",
      income: "€1,200 / month",
      rent: "€450 / month",
      weather: "19°C avg",
      language: "Spanish",
      population: "9.7M",
      security: "Medium",
      taxes: "Low",
      divisa: "PEN"
    }
  },
  {
    id: "bogota",
    cityName: "Bogotá",
    country: "Colombia",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "$7000 COP/$1.80",
      income: "€1,200 / month",
      rent: "€450 / month",
      weather: "14°C avg",
      language: "Spanish",
      population: "7.4M",
      security: "Medium",
      taxes: "Low",
      divisa: "COP"
    }
  },
  {
    id: "cusco",
    cityName: "Cusco",
    country: "Peru",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "S/8/$2.10",
      income: "€900 / month",
      rent: "€300 / month",
      weather: "12°C avg",
      language: "Spanish",
      population: "0.4M",
      security: "Medium",
      taxes: "Low",
      divisa: "PEN"
    }
  },

  // ===== OCEANIA =====
  {
    id: "sydney",
    cityName: "Sydney",
    country: "Australia",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$4.50/$4.50",
      income: "€3,500 / month",
      rent: "€1,100 / month",
      weather: "22°C avg",
      language: "English",
      population: "5.3M",
      security: "High",
      taxes: "Medium",
      divisa: "AUD"
    }
  },
  {
    id: "melbourne",
    cityName: "Melbourne",
    country: "Australia",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$4.20/$4.20",
      income: "€3,300 / month",
      rent: "€1,050 / month",
      weather: "20°C avg",
      language: "English",
      population: "5.1M",
      security: "High",
      taxes: "Medium",
      divisa: "AUD"
    }
  },
  {
    id: "brisbane",
    cityName: "Brisbane",
    country: "Australia",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$4.00/$4.00",
      income: "€3,000 / month",
      rent: "€950 / month",
      weather: "23°C avg",
      language: "English",
      population: "2.6M",
      security: "High",
      taxes: "Medium",
      divisa: "AUD"
    }
  },
  {
    id: "auckland",
    cityName: "Auckland",
    country: "New Zealand",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$5.00/$5.00",
      income: "€2,800 / month",
      rent: "€1,200 / month",
      weather: "18°C avg",
      language: "English",
      population: "1.7M",
      security: "Very High",
      taxes: "High",
      divisa: "NZD"
    }
  },
  {
    id: "wellington",
    cityName: "Wellington",
    country: "New Zealand",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$4.80/$4.80",
      income: "€2,700 / month",
      rent: "€1,100 / month",
      weather: "16°C avg",
      language: "English",
      population: "0.2M",
      security: "Very High",
      taxes: "High",
      divisa: "NZD"
    }
  },
  {
    id: "perth",
    cityName: "Perth",
    country: "Australia",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$4.10/$4.10",
      income: "€3,100 / month",
      rent: "€1,000 / month",
      weather: "24°C avg",
      language: "English",
      population: "2.1M",
      security: "High",
      taxes: "Medium",
      divisa: "AUD"
    }
  },
  {
    id: "fiji-suva",
    cityName: "Suva",
    country: "Fiji",
    continent: "OCEANIA",
    features: {
      lifeCosts: "FJ$6.00/$4.20",
      income: "€1,200 / month",
      rent: "€450 / month",
      weather: "26°C avg",
      language: "English",
      population: "0.1M",
      security: "High",
      taxes: "Low",
      divisa: "FJD"
    }
  }
];

/* ===========================
   MOCK SEARCH FUNCTIONS
   These functions simulate API behavior using the destinations array.
   =========================== */

/**
 * mockSearchContinent(value):
 * Filters destinations by continent.
 * - Input: continent string (example: "EUROPE")
 * - Output: array of destination objects that match that continent
 */
export function mockSearchContinent(value) {
  let res = [];
  console.log(value);

  value = value.trim().toUpperCase();

  destinations.forEach(dest => {
    if (value == dest.continent) {
      console.log(value);
      console.log(dest.continent);
      res.push(dest);
    }
  });

  return res;
}

/* ===========================
   API DATA ADJUSTERS
   These functions transform raw API responses into the format your UI needs.
   =========================== */

/**
 * adjustContinentData(rawData):
 * Converts the API response from country-facts API into a simpler array.
 * 
 * Output objects contain:
 * - cityName (capital)
 * - flag
 * - country (common name)
 */
function adjustContinentData(rawData) {
  const continentData = [];
  let data = rawData.data;

  data.forEach((country) => {
    let city = {
      cityName: "",
      flag: "",
      country: ""
    };

    // Capital comes as an array -> we take the first value
    city.cityName = country.capital[0];
    city.flag = country.flag;
    city.country = country.name.common;

    continentData.push(city);
  });

  return continentData;
}

/* ===========================
   API FUNCTIONS (REAL DATA)
   These functions call RapidAPI endpoints.
   =========================== */

/**
 * createContinentData(continent):
 * Calls an API to get all countries in a region/continent.
 * Then converts that data using adjustContinentData().
 * 
 * Returns: array of simplified objects (capital + flag + country name)
 */
export async function createContinentData(continent) {
  const url = `https://country-facts.p.rapidapi.com/region/${continent}`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7",
      "x-rapidapi-host": "country-facts.p.rapidapi.com"
    }
  };

  try {
    const response = await fetch(url, options);
    let result = await response.json();
    result = adjustContinentData(result);
    return result;
  } catch (error) {
    console.error(error);
  }
}

/**
 * adjustDestinationData(rawData, city, continent):
 * Builds a destination object with extra information for the destination screen.
 * 
 * IMPORTANT:
 * - It looks for the country where capital matches "city"
 * - Then calls a weather API using the country's lat/lng
 * - It extracts currency + language keys dynamically
 * 
 * Returns: array with ONE destination object (or empty array if not found)
 */
function adjustDestinationData(rawData, city, continent /*costs*/) {
  const destinationData = [];
  let data = rawData.data;

  data.forEach(async (country) => {
    let cityData = {
      cityName: "",
      country: "",
      continent: "",
      ubi: "",
      flag: "",
      description: {
        title: "",
        body: ""
      },
      features: {
        weather: "",
        income: "",
        lifeCosts: "",
        rent: "",
        population: "",
        language: "",
        divisa: "",
        security: "",
        taxes: ""
      }
    };

    // Only continue if the capital matches the selected city
    if (country.capital[0] == city) {
      // Weather API call using lat/lng
      const url_w = `https://open-weather13.p.rapidapi.com/fivedaysforcast?latitude=${country.latlng[0]}&longitude=${country.latlng[1]}&lang=EN`;
      const options_w = {
        method: "GET",
        headers: {
          "x-rapidapi-key": "ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7",
          "x-rapidapi-host": "open-weather13.p.rapidapi.com"
        }
      };

      try {
        const response_w = await fetch(url_w, options_w);
        const result_w = await response_w.json();

        // Convert Kelvin to Celsius (API gives temp in Kelvin)
        const tempC = Math.round(result_w.list[1].main.temp - 273.15);

        // Get first currency key (example: "EUR", "USD")
        let divisaKey = Object.keys(country.currencies)[0];

        // Get first language key (example: "eng", "spa")
        let languageKey = Object.keys(country.languages)[0];

        // Fill destination data
        cityData.cityName = country.capital[0];
        cityData.country = country.name.common;
        cityData.continent = continent;
        cityData.ubi = country.latlng;
        cityData.flag = country.flag;

        // Currency name (example: "Euro")
        cityData.features.divisa = country.currencies[divisaKey].name;

        // Language name (example: "English")
        cityData.features.language = country.languages[languageKey];

        cityData.features.population = country.population;
        cityData.features.weather = tempC;

        destinationData.push(cityData);
      } catch (error) {
        console.error(error);
      }
    }
  });

  return destinationData;
}

/**
 * capitalizarPrimeraLetra(str):
 * Utility function that capitalizes the first letter of a string.
 * Example: "spain" -> "Spain"
 * 
 * Used to format country names for API queries.
 */
function capitalizarPrimeraLetra(str) {
  if (typeof str !== "string" || str.length === 0) {
    return "";
  }

  const primeraLetra = str.charAt(0).toUpperCase();
  const restoDeLaCadena = str.slice(1);

  return primeraLetra + restoDeLaCadena;
}

/**
 * createDestinationData(continent, city, country):
 * Gets the destination data for ONE specific city.
 * 
 * Current logic:
 * - Calls country-facts API for the continent
 * - Filters inside adjustDestinationData() by matching the capital name
 * - Calls weather API to add temperature
 * 
 * Returns: array with 1 destination object (or empty array)
 */
export async function createDestinationData(continent, city, country) {
  const url = `https://country-facts.p.rapidapi.com/region/${continent}`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7",
      "x-rapidapi-host": "country-facts.p.rapidapi.com"
    }
  };

  // Format country string (used in commented costs API)
  country = capitalizarPrimeraLetra(country);
  console.log(country);

  try {
    const response_costs = await fetch(url, options);
    let result = await response_costs.json();

    result = adjustDestinationData(result, city, continent);
    console.log(result);

    return result;
  } catch (error) {
    console.error(error);
  }
}

/* ===========================
   MOCK SEARCH (Destination + Text Search)
   =========================== */

/**
 * mockSearchDestination(value):
 * Searches inside destinations by:
 * - cityName (example: "Paris")
 * - id (example: "paris")
 * 
 * Returns: array of matching destination objects
 */
export function mockSearchDestination(value) {
  let res = [];
  console.log(value);

  destinations.forEach(dest => {
    if (value == dest.cityName || value == dest.id) {
      res.push(dest);
    }
  });

  return res;
}

/**
 * mockTextSearch(value):
 * Simulates the search bar autocomplete.
 * It returns all city names that start with the typed string.
 * 
 * Example:
 * - input: "pa"
 * - output: ["Paris"]
 */
export function mockTextSearch(value) {
  let res = [];

  destinations.forEach((busqueda) => {
    let nameBusqueda = busqueda.cityName;
    let nameBusqueda_clean = nameBusqueda.trim().toLowerCase();

    if (nameBusqueda_clean.startsWith(value)) {
      res.push(nameBusqueda);
    }

    console.log(nameBusqueda);
  });

  return res;
}
