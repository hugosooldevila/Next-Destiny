import {initUI, initSearch, showScreen, renderRes, renderContinent, renderDestination, renderFavorites} from './ui.js';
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

async function handleContinentClick(continent){
    selected_continent = continent.trim().toLowerCase()
    let catalogo = await createContinentData(selected_continent)
    showScreen("continent")
    renderContinent(continent, catalogo)
}

function handleBackClick(){
    showScreen("main")
}

async function handleDestinationClick(destination, continent, country){
    selected_destination = destination
    continent = continent.trim().toLowerCase()
    console.log(country)
    let catalogo = await createDestinationData(continent, destination, country)
    catalogo = catalogo[0]
    showScreen("destination")
    renderDestination(selected_destination, catalogo)
}

function handleContinentReturn(continent){
    let catalogo = mockSearchContinent(continent)
    showScreen("continent")
    renderContinent(continent, catalogo)
}

function handleFavoritesClick(data_to_add){
    let catalogo = mockSearchDestination(data_to_add);
    catalogo = catalogo[0].id
    renderFavorites(catalogo);
}

function handleFavoritesCardClick(destination_data){
    let catalogo = mockSearchDestination(destination_data);
    showScreen("destination")
    renderDestination(destination_data, catalogo)
}

initUI({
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
