import {initUI, initSearch, showScreen, changeLanguage, renderLanguageOptions, renderRes, renderContinent, renderDestination, renderFavorites} from './ui.js';
import { createContinentData, createDestinationData, mockSearchContinent, mockSearchDestination, mockTextSearch } from './api.js';


function handleSearch(value){
    let value_clean = value.trim().toLowerCase();
    if(value_clean.length >= 2){
        console.log(`Se ha detectado un nuevo valor: ${value}`)
        let res = mockTextSearch(value_clean)
        if(res.length === 0){
            console.log(`No se han encontrado resultados`)
        }
        else{
            renderRes(res)
        }
    }
    else{
        renderRes([])
    }
}

let selected_continent;
let selected_destination;

function handleOptionclick(option_selected){
    let catalogo = mockSearchDestination(option_selected);
    showScreen("destination")
    renderDestination(option_selected, catalogo)
    
}

function handleContinentClick(continent){
    selected_continent = continent.trim().toLowerCase()
    /*let catalogo = await createContinentData(selected_continent)*/
    let catalogo = mockSearchContinent(selected_continent)
    showScreen("continent")
    renderContinent(continent, catalogo)
}

function handleBackClick(){
    showScreen("main")
}

function handleDestinationClick(destination, continent, country){
    selected_destination = destination
    continent = continent.trim().toLowerCase()
    let destination_id = destination.trim().toLowerCase()
    /*let catalogo = await createDestinationData(continent, destination, country)*/
    let catalogo = mockSearchDestination(selected_destination)
    catalogo = catalogo[0]
    showScreen("destination")
    renderDestination(selected_destination, catalogo, destination_id)
}

function handleContinentReturn(continent){
    let catalogo = mockSearchContinent(continent)
    showScreen("continent")
    renderContinent(continent, catalogo)
}

function handleFavoritesClick(data_to_add){
    console.log(data_to_add)
    let catalogo = mockSearchDestination(data_to_add);
    console.log(catalogo)
    catalogo = catalogo[0].id
    renderFavorites(catalogo);
}

function handleFavoritesCardClick(destination_data){
    let catalogo = mockSearchDestination(destination_data);
    catalogo = catalogo[0]
    showScreen("destination")
    renderDestination(destination_data, catalogo)
}

function handleLanguageClick(){
    renderLanguageOptions()
}

function handleLanguageChange(lan){
    changeLanguage(lan);
}

initUI({
    onLanguageClick: handleLanguageClick,
    onLanguageChange: handleLanguageChange,
    onOptionClick: handleOptionclick,
    onContinentClick: handleContinentClick,
    onReturnClick: handleBackClick,
    onDestinationClick: handleDestinationClick,
    onContinentReturnClick: handleContinentReturn,
    onFavoritesClick: handleFavoritesClick,
    onFavoritesCardClick: handleFavoritesCardClick
})

initSearch(handleSearch)


showScreen("main")

/*Te has quedado arreglando el programa para funcionar con mock */
