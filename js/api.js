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

export function mockSearch(value){
    console.log(`Iniciando la busqueda para el valor: ${value}`)
    let res = [];
    data.forEach(place => {
        if(place.name.includes(value)){
            res.push(place);
        }
    })
    return res
}