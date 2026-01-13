/*Creamos todas las variables*/

/*Header*/
const logo = document.getElementsByClassName("logo-header");
const btn_search = document.getElementsByClassName("btn-search");
const txt_search = document.getElementsByClassName("txt-search");
const slc_lang = document.getElementsByClassName("language");
const results_box_container = document.getElementById("results-box-container");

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
const btn_back_main = document.getElementById("return-from-continent");
const btn_go_destination = document.getElementById("go-to-destination");
const cr_continent = document.getElementById("current-continent");
const destination_list = document.getElementById("destination-list");
/*Destination Screen*/
const destination_screen = document.getElementById("destination-screen");
const btn_back_continent = document.getElementById("return-continent");
const destination_ttl = document.getElementById("destination-ttl")

/*Creamos las funciones para avisar a main de lo que ocurre*/
/*
export function renderRes(respuesta){
    results_box_container.innerHTML = ""
    respuesta.forEach(res => {
        results_box_container.innerHTML += `<p>Busqueda relacionada: ${res.name}-${res.country}</p>`
    });
}

export function initSearch(onSearchHandler){
    txt_search.forEach(current_txt_search => {
        current_txt_search.addEventListener("input", (ev)=>{
            onSearchHandler(ev.target.value)
        })
    });
    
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
    destination_list.innerHTML=""
    cr_continent.textContent = selected_continent;
    catalogo.forEach(destination => {
        let dest = document.createElement("li")
        dest.id = destination.name
        dest.dataset.name = destination.name;
        destination_list.appendChild(dest)
        dest.textContent = `Tu nuevo destino es ${destination.name}`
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
    destination_list.addEventListener("click", (ev) => {
        if (ev.target.tagName === "LI") {
            onDestinationClick(ev.target.dataset.name);
        }
    });
    btn_back_continent.addEventListener("click", ()=>{
        onContinentReturnClick()
    })
}
