import {initUI, showScreen, renderContinent, renderDestination, renderFavorites, renderRemoveFavorites} from './ui.js';
import { mockSearchContinent, mockSearchDestination } from './api.js';
/* 

function onSearchHandler(value){
    let value_clean = value.trim();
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
*/
let selected_continent;
let selected_destination;

function handleContinentClick(continent){
    selected_continent = continent
    let catalogo = mockSearchContinent(continent)
    showScreen("continent")
    renderContinent(selected_continent, catalogo)
}

function handleBackClick(){
    showScreen("main")
}

function handleDestinationClick(destination){
    selected_destination = destination
    let catalogo = mockSearchDestination(destination)
    showScreen("destination")
    renderDestination(selected_destination, catalogo)
}

function handleContinentReturn(){
    showScreen("continent")
}

function handleFavoritesClick(data_to_add){
    let catalogo = mockSearchDestination(data_to_add);
    renderFavorites(catalogo);
}

function handleFavoritesRemoveClick(data_to_remove){
    renderRemoveFavorites(data_to_remove);
}

initUI({
    onContinentClick: handleContinentClick,
    onReturnClick: handleBackClick,
    onDestinationClick: handleDestinationClick,
    onContinentReturnClick: handleContinentReturn,
    onFavoritesClick: handleFavoritesClick,
    onFavoritesRemoveClick: handleFavoritesRemoveClick
})

/*initSearch(onSearchHandler)*/


showScreen("main")
