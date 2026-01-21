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

  // Continents (h4 dentro de cada box)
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

  // Destination features titles (h2)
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



export const destinations = [
  // ===== EUROPE =====
  {
    id: "paris",
    cityName: "Paris",
    country: "France",
    continent: "EUROPE",
    features: {
      lifeCosts: "€3.80",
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
      lifeCosts: "€3.55",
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

  // ===== AFRICA =====
  {
    id: "cape-town",
    cityName: "Cape Town",
    country: "South Africa",
    continent: "AFRICA",
    features: {
      lifeCosts: "R35.00",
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

  // ===== ASIA =====
  {
    id: "tokyo",
    cityName: "Tokyo",
    country: "Japan",
    continent: "ASIA",
    features: {
      lifeCosts: "¥450",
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

  // ===== NORTH AMERICA =====
  {
    id: "new-york",
    cityName: "New York",
    country: "USA",
    continent: "NORTH-AMERICA",
    features: {
      lifeCosts: "$5.00",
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

  // ===== SOUTH AMERICA =====
  {
    id: "buenos-aires",
    cityName: "Buenos Aires",
    country: "Argentina",
    continent: "SOUTH-AMERICA",
    features: {
      lifeCosts: "$2,200",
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

  // ===== OCEANIA =====
  {
    id: "sydney",
    cityName: "Sydney",
    country: "Australia",
    continent: "OCEANIA",
    features: {
      lifeCosts: "$4.50",
      income: "€3,500 / month",
      rent: "€1,100 / month",
      weather: "22°C avg",
      language: "English",
      population: "5.3M",
      security: "High",
      taxes: "Medium",
      divisa: "AUD"
    }
  }
];




export function mockSearchContinent(value){
    let res=[];
    console.log(value)
    value = value.trim().toUpperCase()
    destinations.forEach(dest => {
        if(value==dest.continent){
          console.log(value)
          console.log(dest.continent)
          res.push(dest)
        }
    });
    return res
}

function adjustContinentData(rawData){
  const continentData = [];
  let data = rawData.data
  data.forEach((country)=>{
    let city = {
      cityName:"",
      flag:"",
      country:""
    }
    city.cityName = country.capital[0]
    city.flag = country.flag
    city.country = country.name.common
    continentData.push(city)
  });
  return continentData;
}

export async function createContinentData(continent){
  const url = `https://country-facts.p.rapidapi.com/region/${continent}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7',
      'x-rapidapi-host': 'country-facts.p.rapidapi.com'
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

function adjustDestinationData(rawData, city, continent, /*costs*/){
  const destinationData = [];
  let data = rawData.data
  data.forEach(async (country)=>{
    let cityData = {
      cityName:"",
      country:"",
      continent:"",
      ubi:"",
      flag:"",
      description:{
        title:"",
        body:""
      },
      features: {
        weather:"",
        income:"",
        lifeCosts:"",
        rent:"",
        population:"",
        language:"",
        divisa:"",
        security:"",
        taxes:""
      }
    }
    /*const salaryNetMonthly = costs["Average Monthly Net Salary (After Tax)"];
    const rent1BedroomCenter = costs["1 Bedroom Apartment in City Centre"];
    const cappuccinoPrice = costs["Cappuccino (Regular Size)"];*/

    if(country.capital[0] == city){

      const url_w = `https://open-weather13.p.rapidapi.com/fivedaysforcast?latitude=${country.latlng[0]}&longitude=${country.latlng[1]}&lang=EN`;
      const options_w = {
        method: 'GET',
        headers: {
          'x-rapidapi-key': 'ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7',
          'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
      };

      try {
        const response_w = await fetch(url_w, options_w);
        const result_w = await response_w.json();
        const tempC = Math.round(result_w.list[1].main.temp - 273.15);
        let divisaKey = Object.keys(country.currencies)[0];
        let languageKey = Object.keys(country.languages)[0];
        cityData.cityName = country.capital[0]
        cityData.country = country.name.common
        cityData.continent = continent
        cityData.ubi = country.latlng
        cityData.flag = country.flag
        cityData.features.divisa = country.currencies[divisaKey].name
        cityData.features.language = country.languages[languageKey]
        cityData.features.population = country.population
        cityData.features.weather = tempC
        /*cityData.features.rent = rent1BedroomCenter
        cityData.features.income = salaryNetMonthly
        cityData.features.lifeCosts = cappuccinoPrice*/
        destinationData.push(cityData)
      } catch (error) {
        console.error(error);
      }
    }
  });
  return destinationData;
}

function capitalizarPrimeraLetra(str) {
  if (typeof str !== 'string' || str.length === 0) {
    return '';
  }
  const primeraLetra = str.charAt(0).toUpperCase();
  const restoDeLaCadena = str.slice(1);
  return primeraLetra + restoDeLaCadena;
}

export async function createDestinationData(continent, city, country){
  const url = `https://country-facts.p.rapidapi.com/region/${continent}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7',
      'x-rapidapi-host': 'country-facts.p.rapidapi.com'
    }
  };
  
  country = capitalizarPrimeraLetra(country)
  console.log(country)

  /*const url_costs = `https://global-city-cost-api.p.rapidapi.com/get%2Bcities%2Bby%2Bcountry%2Bv2?country=${country}`;
  const options_costs = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7',
      'x-rapidapi-host': 'global-city-cost-api.p.rapidapi.com'
    }
  };*/


  try {
    /*const response = await fetch(url_costs, options_costs);
    const result_costs = await response.json();*/
    const response_costs = await fetch(url, options);
    let  result = await response_costs.json();
    result = adjustDestinationData(result, city, continent/*, result_costs*/);
    console.log(result)
    return result;
  } catch (error) {
    console.error(error);
  }

}

export function mockSearchDestination(value){
    let res=[];
    console.log(value)
    destinations.forEach(dest => {
        if(value==dest.cityName || value==dest.id){
            res.push(dest)
        }
    });
    return res
}

export function mockTextSearch(value){
  let res = [];
  destinations.forEach((busqueda) => {
    let nameBusqueda = busqueda.cityName
    let nameBusqueda_clean = nameBusqueda.trim().toLowerCase()
    if(nameBusqueda_clean.startsWith(value)){
      res.push(nameBusqueda);
    }
    console.log(nameBusqueda)
  });
  return res
}