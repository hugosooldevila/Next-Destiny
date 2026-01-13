const data = [{
    name: "Oslo",
    country: "Norway"
},
{
    name: "Sidney",
    country: "Australia"
},
{
    name: "Madrid",
    country: "Spain"
}]

export const destinations = [
  // EUROPE
  { name: "Paris", continent: "EUROPE" },
  { name: "Berlin", continent: "EUROPE" },
  { name: "Madrid", continent: "EUROPE" },
  { name: "Rome", continent: "EUROPE" },

  // AFRICA
  { name: "Cape Town", continent: "AFRICA" },
  { name: "Marrakech", continent: "AFRICA" },
  { name: "Nairobi", continent: "AFRICA" },
  { name: "Cairo", continent: "AFRICA" },

  // ASIA
  { name: "Tokyo", continent: "ASIA" },
  { name: "Bangkok", continent: "ASIA" },
  { name: "Seoul", continent: "ASIA" },
  { name: "Singapore", continent: "ASIA" },

  // NORTH AMERICA
  { name: "New York", continent: "NORTH-AMERICA" },
  { name: "San Francisco", continent: "NORTH-AMERICA" },
  { name: "Toronto", continent: "NORTH-AMERICA" },
  { name: "Vancouver", continent: "NORTH-AMERICA" },

  // SOUTH AMERICA
  { name: "Buenos Aires", continent: "SOUTH-AMERICA" },
  { name: "Rio de Janeiro", continent: "SOUTH-AMERICA" },
  { name: "Lima", continent: "SOUTH-AMERICA" },
  { name: "Santiago", continent: "SOUTH-AMERICA" },

  // OCEANIA
  { name: "Sydney", continent: "OCEANIA" },
  { name: "Melbourne", continent: "OCEANIA" },
  { name: "Auckland", continent: "OCEANIA" },
  { name: "Brisbane", continent: "OCEANIA" }
];

export function mockSearch(value){
    let res = [];
    data.forEach(place => {
        if(place.name.includes(value)){
            res.push(place);
        }
    })
    return res
}

export function mockSearchContinent(value){
    let res=[];
    destinations.forEach(dest => {
        if(value==dest.continent){
            res.push(dest)
        }
    });
    return res
}