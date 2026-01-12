import {initSearch, renderRes} from './ui.js';
import { mockSearch } from './api.js';

function onSearchHandler(value){
    /*Limpiamos el valor*/
    let value_clean = value.trim();
    /*Validaciones de busqueda*/
    if(value_clean.length >= 3){
        console.log(`Se ha detectado un nuevo valor: ${value}`)
        let res = mockSearch(value_clean)
        if(res.length === 0){
            console.log(`No se han encontrado resultados`)
        }
        else{
            console.log("Hasta aqui bien")
            renderRes(res)
        }
    }
    else{
        onSearchRes([])
    }
}

initSearch(onSearchHandler)
