/*Creamos todas las variables*/

/*Header*/
const logo = document.getElementsByClassName("logo-header");
const btn_search = document.getElementById("btn-search");
const txt_search = document.getElementById("txt-search");
const slc_lang = document.getElementsByClassName("language");

/*Main Screen*/
const main_screen = document.getElementById("main-screen");
const europe_opt = document.getElementById("EUROPE");
const africa_opt = document.getElementById("AFRICA");
const asia_opt = document.getElementById("ASIA");
const north_america_opt = document.getElementById("NORTH-AMERICA");
const south_america_opt = document.getElementById("SOUTH-AMERICA");
const oceania_opt = document.getElementById("OCEANIA");
const best_box_container = document.getElementById("best-box-container");
const favorite_btn_fav_clicked = document.getElementById("favorite-btn-fav-clicked");
/*Continent Screen*/
const continent_screen = document.getElementById("continent-screen");
const continent_ttl = document.getElementById("continent-ttl")
const btn_back_main = document.getElementById("return-from-continent");
const destination_container = document.getElementById("destinations-box-container");
/*Destination Screen*/
const destination_screen = document.getElementById("destination-screen");
const btn_back_continent = document.getElementById("return-from-destination");
const destination_ttl = document.getElementById("destination-ttl");
const destination_hero = document.getElementById("destination-hero");
const destination_hero_img = document.getElementById("destination-hero-img");
const destination_hero_city = document.getElementById("destination-hero-city");
const destination_hero_continent = document.getElementById("destination-hero-continent");
const destination_btn_fav = document.getElementById("destination-btn-fav");
const destination_btn_fav_clicked = document.getElementById("destination-btn-fav-clicked")
const destination_descrpition = document.getElementById("destination-description");
const description_ttl = document.getElementById("description-ttl")
const description_body = document.getElementById("description-body");
const feature_lifecosts = document.getElementById("feature-lifecosts");
const feature_payment = document.getElementById("feature-payment");
const feature_rent = document.getElementById("feature-rent");
const feature_weather = document.getElementById("feature-weather");
const feature_language = document.getElementById("feature-language");
const feature_population = document.getElementById("feature-population");
const feature_security = document.getElementById("feature-security");
const feature_taxes = document.getElementById("feature-taxes");
const feature_holidays = document.getElementById("feature-holidays");


/*Creamos las funciones para avisar a main de lo que ocurre*/
/*
export function renderRes(respuesta){
    let respuesta;
    respuesta.forEach(res => {
        respuesta.push(res)
    });
}

export function initSearch(onSearchHandler){
    txt_search.addEventListener("input", (ev)=>{
        onSearchHandler(ev.target.value)
    })
}
*/


export function showScreen(newScreen){
    main_screen.classList.add("hidden");
    continent_screen.classList.add("hidden");
    destination_screen.classList.add("hidden");

    if(newScreen=="main"){
        main_screen.classList.remove("hidden");
    }
    else if(newScreen=="continent"){
        continent_screen.classList.remove("hidden");
    }
    else if(newScreen=="destination"){
        destination_screen.classList.remove("hidden");
    }
}

export function renderContinent(selected_continent, catalogo){
    destination_container.innerHTML=""
    continent_ttl.textContent = selected_continent;
    catalogo.forEach(destination => {
        let dest_box_container = document.createElement("div")
        dest_box_container.id = destination.name
        dest_box_container.classList.add("destination-opt")
        dest_box_container.dataset.name = destination.name;
        let dest_img = document.createElement("img")
        dest_img.classList.add("city-img");
        let dest_name = document.createElement("h4");
        dest_name.classList.add("city-ttl")
        dest_name.textContent = destination.name
        dest_box_container.appendChild(dest_img)
        dest_box_container.appendChild(dest_name)
        destination_container.appendChild(dest_box_container)
    });
}

export function renderDestination(selected_destination, destination_data){
    destination_ttl.textContent = selected_destination;
    let catalogo = destination_data[0]
    destination_hero_continent.textContent = `${catalogo.continent} - ${catalogo.country}`;
    destination_hero_city.textContent = catalogo.name
    description_ttl.textContent = catalogo.description.title;
    description_body.textContent = catalogo.description.body;
    feature_lifecosts.textContent = catalogo.features.lifeCosts;
    feature_payment.textContent = catalogo.features.income;
    feature_rent.textContent = catalogo.features.rent;
    feature_weather.textContent = catalogo.features.weather;
    feature_language.textContent = catalogo.features.language;
    feature_population.textContent = catalogo.features.population;
    feature_security.textContent = catalogo.features.security;
    feature_taxes.textContent = catalogo.features.taxes;
    feature_holidays.textContent = catalogo.features.holidays;
}

export function renderFavorites(destino_to_add){

    if (destination_btn_fav.classList.contains("hide")){
        destination_btn_fav.classList.remove("hide");
        destination_btn_fav_clicked.classList.add("hide");
        best_box_container.forEach(destination => {
            if (destination.id == destino_to_add){
                best_box_container.remove(destination)
            }
        });
    }

    if (destination_btn_fav_clicked.classList.contains("hide")){
        destination_btn_fav.classList.add("hide");
        destination_btn_fav_clicked.classList.remove("hide");
        let favorite_dest_container = document.createElement("div")
        favorite_dest_container.classList.add("favorite-dest-container")
        favorite_dest_container.id = destino_to_add;
        let favorite_img = document.createElement("img");
        favorite_img.classList.add("favorite-img");
        let favorite_city = document.createElement("h4");
        favorite_city.classList.add("favorite-city");
        favorite_city.textContent = destino_to_add.name;
        let favorite_continent = document.createElement("h3");
        favorite_continent.classList.add("favorite_continent");
        favorite_continent.textContent = `${destino_to_add.continent} - ${destino_to_add.country}`;

        let favorite_btn_fav_clicked = document.createElement("img");
        favorite_btn_fav_clicked.classList.add("favorite-btn-fav-clicked");
        favorite_dest_container.append(favorite_img, favorite_city, favorite_continent, favorite_btn_fav_clicked);
        best_box_container.appendChild(favorite_dest_container);
    }
}

export function renderRemoveFavorites(data_to_remove){
    destination_btn_fav.classList.remove("fav");
    destination_btn_fav_clicked.classList.add("fav");
    best_box_container.forEach(destination => {
        if (destination.id == data_to_remove){
            best_box_container.remove(destination)
        }
    });
}

export function initUI({onContinentClick, onReturnClick, onDestinationClick, onContinentReturnClick, onFavoritesClick, onFavoritesRemoveClick}){
    europe_opt.addEventListener("click", ()=>{
        onContinentClick("EUROPE")
    })
    africa_opt.addEventListener("click", ()=>{
        onContinentClick("AFRICA")
    })
    asia_opt.addEventListener("click", ()=>{
        onContinentClick("ASIA")
    })
    north_america_opt.addEventListener("click", ()=>{
        onContinentClick("NORTH-AMERICA")
    })
    south_america_opt.addEventListener("click", ()=>{
        onContinentClick("SOUTH-AMERICA")
    })
    oceania_opt.addEventListener("click", ()=>{
        onContinentClick("OCEANIA")
    })
    btn_back_main.addEventListener("click", ()=>{
        onReturnClick()
    })
    destination_container.addEventListener("click", (ev) => {
        const card = ev.target.closest(".destination-opt");
        if (!card) return;
        onDestinationClick(card.dataset.name);
    });
    btn_back_continent.addEventListener("click", ()=>{
        onContinentReturnClick()
    })
    destination_btn_fav.addEventListener("click", ()=>{
        let data = destination_hero.find("#destination-hero-city");
        if (!data){
            console.log("no se a encontrado el archivo")
        }
        onFavoritesClick(data.textContent);
    })
    destination_btn_fav_clicked.addEventListener("click", ()=>{
        let data = destination_hero.find("#destination-hero-city");
        if (!data){
            console.log("no se a encontrado el archivo")
        }
        onFavoritesClick(data.textContent);
    })
    favorite_btn_fav_clicked.addEventListener("click", (ev)=>{
        let data = ev.target.closest(".favorite-dest-container");
        onFavoritesRemoveClick(data.id);
    })
}
