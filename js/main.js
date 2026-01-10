import {initSearch} from './ui.js';

function onSearchHandler(value){
    /*Validaciones de busqueda*/
    if(value.length >= 3 && typeof value == "string"){
        console.log(`Se ha detectado un nuevo valor: ${value}`)
    }
    else{
        console.log("Valor no valido por el momento")
    }
}

initSearch(onSearchHandler)