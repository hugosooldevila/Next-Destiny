/*Creamos todas las variables*/

/*Header*/
const logo = document.getElementById("logo-header");
const btn_search = document.getElementById("btn-search");
const txt_search = document.getElementById("txt-search");
const slc_lang = document.getElementById("language");


/*Creamos las funciones para avisar a main de lo que ocurre*/

export function initSearch(onSearchHandler){
    txt_search.addEventListener("input", (ev)=>{
        onSearchHandler(ev.target.value)
    })
}
