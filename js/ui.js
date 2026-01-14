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
/*Continent Screen*/
const continent_screen = document.getElementById("continent-screen");
const continent_ttl = document.getElementById("continent-ttl")
const btn_back_main = document.getElementById("return-from-continent");
const destination_container = document.getElementById("destinations-box-container");
/*Destination Screen*/
const destination_screen = document.getElementById("destination-screen");
const btn_back_continent = document.getElementById("return-from-destination");
const destination_ttl = document.getElementById("destination-ttl");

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
        let dest_name = document.createElement("h4")
        dest_name.textContent = destination.name
        dest_box_container.appendChild(dest_img)
        dest_box_container.appendChild(dest_name)
        destination_container.appendChild(dest_box_container)
    });
}

export function renderDestination(selected_destination){
    destination_ttl.textContent = selected_destination
}

export function initUI({onContinentClick, onReturnClick, onDestinationClick, onContinentReturnClick}){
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
}
