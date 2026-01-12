/*Creamos todas las variables*/

/*Header*/
const logo = document.getElementById("logo-header");
const btn_search = document.getElementById("btn-search");
const txt_search = document.getElementById("txt-search");
const slc_lang = document.getElementById("language");
const results_box_container = document.getElementById("results-box-container");


/*Creamos las funciones para avisar a main de lo que ocurre*/

export function renderRes(respuesta){
    results_box_container.innerHTML = ""
    respuesta.forEach(res => {
        results_box_container.innerHTML += `<p>Busqueda relacionada: ${res.name}-${res.country}</p>`
    });
}

export function initSearch(onSearchHandler){
    txt_search.addEventListener("input", (ev)=>{
        onSearchHandler(ev.target.value)
    })
}
