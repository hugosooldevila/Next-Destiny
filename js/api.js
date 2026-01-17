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