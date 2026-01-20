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




export const destinations = [
  // ===== EUROPE =====
  {
    id: "paris",
    name: "Paris",
    country: "France",
    continent: "EUROPE",
    image: "images/destinations/paris.jpg",
    description: {
      title: "A cultural and vibrant European capital",
      body: "Paris offers a balanced lifestyle for remote workers seeking culture, walkable neighborhoods and excellent connectivity. The city combines history, gastronomy and modern coworking spaces."
    },
    features: {
      lifeCosts: "€1,600 / month",
      income: "€2,800 / month",
      rent: "€900 / month",
      weather: "18°C avg",
      language: "French",
      population: "2.1M",
      security: "High",
      taxes: "Medium",
      holidays: "11 national days"
    }
  },
  {
    id: "berlin",
    name: "Berlin",
    country: "Germany",
    continent: "EUROPE",
    image: "images/destinations/berlin.jpg",
    description: {
      title: "Creative hub with affordable living",
      body: "Berlin is known for its creative atmosphere, tech scene and relatively affordable cost of living compared to other European capitals."
    },
    features: {
      lifeCosts: "€1,400 / month",
      income: "€2,600 / month",
      rent: "€750 / month",
      weather: "16°C avg",
      language: "German",
      population: "3.6M",
      security: "High",
      taxes: "Medium",
      holidays: "13 national days"
    }
  },

  // ===== AFRICA =====
  {
    id: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    continent: "AFRICA",
    image: "images/destinations/capetown.jpg",
    description: {
      title: "Nature, ocean and remote-friendly lifestyle",
      body: "Cape Town offers stunning landscapes, affordable living and a growing digital nomad community with good internet infrastructure."
    },
    features: {
      lifeCosts: "€1,100 / month",
      income: "€1,800 / month",
      rent: "€500 / month",
      weather: "20°C avg",
      language: "English",
      population: "4.6M",
      security: "Medium",
      taxes: "Low",
      holidays: "12 national days"
    }
  },

  // ===== ASIA =====
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    continent: "ASIA",
    image: "images/destinations/tokyo.jpg",
    description: {
      title: "Ultra-connected city with top-tier infrastructure",
      body: "Tokyo is a safe, modern city offering unmatched public transport, fast internet and a unique cultural experience."
    },
    features: {
      lifeCosts: "€1,700 / month",
      income: "€3,000 / month",
      rent: "€850 / month",
      weather: "17°C avg",
      language: "Japanese",
      population: "13.9M",
      security: "Very High",
      taxes: "Medium",
      holidays: "16 national days"
    }
  },

  // ===== NORTH AMERICA =====
  {
    id: "new-york",
    name: "New York",
    country: "USA",
    continent: "NORTH-AMERICA",
    image: "images/destinations/newyork.jpg",
    description: {
      title: "Global city with endless opportunities",
      body: "New York is ideal for ambitious remote workers seeking networking, culture and top-tier services, though living costs are high."
    },
    features: {
      lifeCosts: "€2,500 / month",
      income: "€4,000 / month",
      rent: "€1,400 / month",
      weather: "15°C avg",
      language: "English",
      population: "8.5M",
      security: "Medium",
      taxes: "High",
      holidays: "10 national days"
    }
  },

  // ===== SOUTH AMERICA =====
  {
    id: "buenos-aires",
    name: "Buenos Aires",
    country: "Argentina",
    continent: "SOUTH-AMERICA",
    image: "images/destinations/buenosaires.jpg",
    description: {
      title: "European-style city with low cost of living",
      body: "Buenos Aires combines rich culture, affordable prices and a relaxed lifestyle, making it attractive for digital nomads."
    },
    features: {
      lifeCosts: "€900 / month",
      income: "€1,600 / month",
      rent: "€400 / month",
      weather: "19°C avg",
      language: "Spanish",
      population: "3M",
      security: "Medium",
      taxes: "Low",
      holidays: "15 national days"
    }
  },

  // ===== OCEANIA =====
  {
    id: "sydney",
    name: "Sydney",
    country: "Australia",
    continent: "OCEANIA",
    image: "images/destinations/sydney.jpg",
    description: {
      title: "High quality of life by the ocean",
      body: "Sydney offers excellent weather, safety and infrastructure, ideal for remote workers who enjoy outdoor living."
    },
    features: {
      lifeCosts: "€2,000 / month",
      income: "€3,500 / month",
      rent: "€1,100 / month",
      weather: "22°C avg",
      language: "English",
      population: "5.3M",
      security: "High",
      taxes: "Medium",
      holidays: "13 national days"
    }
  }
];


export function mockSearchContinent(value){
    let res=[];
    destinations.forEach(dest => {
        if(value==dest.continent){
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

function adjustDestinationData(rawData, city, continent, costs){
  const destinationData = [];
  let data = rawData.data
  data.forEach((country)=>{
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
    const salaryNetMonthly = costs["Average Monthly Net Salary (After Tax)"];
    const rent1BedroomCenter = costs["1 Bedroom Apartment in City Centre"];
    const cappuccinoPrice = costs["Cappuccino (Regular Size)"];

    if(country.capital[0] == city){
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
      cityData.features.rent = rent1BedroomCenter
      cityData.features.income = salaryNetMonthly
      cityData.features.lifeCosts = cappuccinoPrice
      destinationData.push(cityData)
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

  const url_costs = `https://global-city-cost-api.p.rapidapi.com/get%2Bcities%2Bby%2Bcountry%2Bv2?country=${country}`;
  const options_costs = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'ae9ff7b8e3msh64a49ab0313cf76p15e98bjsn7be67ea929d7',
      'x-rapidapi-host': 'global-city-cost-api.p.rapidapi.com'
    }
  };

  try {
    const response = await fetch(url_costs, options_costs);
    const result_costs = await response.json();
    const response_costs = await fetch(url, options);
    let  result = await response_costs.json();
    result = adjustDestinationData(result, city, continent, result_costs);
    return result;
  } catch (error) {
    console.error(error);
  }

}

export function mockSearchDestination(value){
    let res=[];
    destinations.forEach(dest => {
        if(value==dest.name || value==dest.id){
            res.push(dest)
        }
    });
    return res
}

export function mockTextSearch(value){
  let res = [];
  destinations.forEach((busqueda) => {
    let nameBusqueda = busqueda.name
    let nameBusqueda_clean = nameBusqueda.trim().toLowerCase()
    if(nameBusqueda_clean.startsWith(value)){
      res.push(nameBusqueda);
    }
    console.log(nameBusqueda)
  });
  return res
}