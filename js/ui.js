/*Creamos todas las variables*/

import { mockSearchDestination, travelQuotes } from "./api.js";

/*Header*/
const logo = document.getElementsByClassName("logo-header");
const btn_search = document.getElementById("btn-search");
const txt_search = document.getElementById("txt-search");
const slc_lang = document.getElementsByClassName("language");

/*Main Screen*/
const main_screen = document.getElementById("main-screen");
const results_box = document.getElementById("results-box");
const results_list = document.getElementById("results-list");
const europe_opt = document.getElementById("EUROPE");
const africa_opt = document.getElementById("AFRICA");
const asia_opt = document.getElementById("ASIA");
const north_america_opt = document.getElementById("NORTH-AMERICA");
const south_america_opt = document.getElementById("SOUTH-AMERICA");
const oceania_opt = document.getElementById("OCEANIA");
const best_box_container = document.getElementById("best-box-container");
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

export function renderRes(respuesta){
    if(respuesta.length == 0){
        results_box.classList.add("hide")
    }
    else{
        results_box.classList.remove("hide")
        results_list.innerHTML = "";
        respuesta.forEach(opcion => {
            let opcion_lista = document.createElement("LI");
            opcion_lista.textContent = opcion;
            opcion_lista.dataset.name = opcion;
            results_list.appendChild(opcion_lista)
        });
    }
}

export function initSearch(handleSearch){
    txt_search.addEventListener("input", (ev)=>{
        handleSearch(ev.target.value)
    })
}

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
    console.log(catalogo)
    catalogo.forEach(destination => {
        let dest_box_container = document.createElement("div")
        dest_box_container.id = destination.cityName;
        dest_box_container.classList.add("destination-opt")
        dest_box_container.dataset.id = selected_continent;
        dest_box_container.dataset.class = destination.country;
        dest_box_container.dataset.name = destination.cityName; /*Madrid*/
        let dest_img = document.createElement("img")
        dest_img.classList.add("city-img");
        dest_img.src = destination.flag;
        let dest_name = document.createElement("h4");
        dest_name.classList.add("city-ttl")
        dest_name.textContent = destination.cityName;
        dest_box_container.appendChild(dest_img)
        dest_box_container.appendChild(dest_name)
        destination_container.appendChild(dest_box_container)
    });
}

function verificationFav(destino){
    let index = favorites_list.indexOf(destino)

    if(index == -1){
        destination_btn_fav.classList.remove("hide")
        destination_btn_fav_clicked.classList.add("hide")
    }else{
        destination_btn_fav.classList.add("hide")
        destination_btn_fav_clicked.classList.remove("hide")
    }
}

export function renderDestination(selected_destination, catalogo, destination_id){
    let sentence = travelQuotes[Math.floor(Math.random() * 20)]
    verificationFav(destination_id)
    destination_ttl.textContent = selected_destination;
    destination_ttl.dataset.id = catalogo.continent;
    destination_hero_continent.textContent = `${catalogo.continent.toUpperCase()} - ${catalogo.country.toUpperCase()}`;
    destination_hero_city.textContent = catalogo.cityName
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

function updateFavorites(favorites_list){
    best_box_container.innerHTML="";

    favorites_list.forEach(favoriteId => {
        let favorite = mockSearchDestination(favoriteId)
        favorite = favorite[0]
        let favorite_dest_container = document.createElement("div")
        favorite_dest_container.classList.add("favorite-dest-container")
        favorite_dest_container.id = favorite.name;
        favorite_dest_container.dataset.id = favorite.id;
        favorite_dest_container.dataset.name = favorite.name;
        let favorite_img = document.createElement("img");
        favorite_img.classList.add("favorite-img");
        let favorite_city = document.createElement("h4");
        favorite_city.classList.add("favorite-city");
        favorite_city.textContent = favorite.name;
        let favorite_continent = document.createElement("h3");
        favorite_continent.classList.add("favorite-continent");
        favorite_continent.textContent = `${favorite.continent} - ${favorite.country}`;

        let favorite_btn_fav_clicked = document.createElement("img");
        favorite_btn_fav_clicked.classList.add("favorite-btn-fav-clicked");
        favorite_btn_fav_clicked.src = "images/DESTINATION/btn_fav_clicked.png"
        favorite_dest_container.append(favorite_img, favorite_city, favorite_continent, favorite_btn_fav_clicked);
        best_box_container.appendChild(favorite_dest_container);
    });
}

const favorites_list = [];

export function renderFavorites(destino_to_add){

    let index = favorites_list.indexOf(destino_to_add)

    if(index == -1){
        favorites_list.push(destino_to_add);
        destination_btn_fav.classList.add("hide")
        destination_btn_fav_clicked.classList.remove("hide")
    }else{
        favorites_list.splice(index, 1);
        destination_btn_fav.classList.remove("hide")
        destination_btn_fav_clicked.classList.add("hide")
    }
    updateFavorites(favorites_list)
}


export function initUI({onOptionClick, onContinentClick, onReturnClick, onDestinationClick, onContinentReturnClick, onFavoritesClick, onFavoritesRemoveClick, onFavoritesCardClick}){
    results_list.addEventListener("click", (ev) => {
        const li = ev.target.closest("li");
        if (!li) return;
        onOptionClick(li.dataset.name);
    });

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
        onContinentClick("AMERICA")
    })
    south_america_opt.addEventListener("click", ()=>{
        onContinentClick("AMERICA")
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
        onDestinationClick(card.dataset.name, card.dataset.id, card.dataset.class);
    });
    btn_back_continent.addEventListener("click", ()=>{
        let data = destination_ttl
        onContinentReturnClick(data.dataset.id)
    })
    destination_btn_fav.addEventListener("click", ()=>{
        let data = destination_hero_city;
        if (!data){
            console.log("no se a encontrado el archivo")
        }
        onFavoritesClick(data.textContent);
    })
    destination_btn_fav_clicked.addEventListener("click", ()=>{
        let data = destination_hero_city;
        if (!data){
            console.log("no se a encontrado el archivo")
        }
        onFavoritesClick(data.textContent);
    })
    best_box_container.addEventListener("click", (ev) => {
        const card = ev.target.closest(".favorite-dest-container");
        if (!card) return;

        if (ev.target.classList.contains("favorite-btn-fav-clicked")) {
            onFavoritesClick(card.dataset.name); 
            return;
        }

        onFavoritesCardClick(card.dataset.name);
    });
}
