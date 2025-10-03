import type { GiphyRandomResponse } from "./data/giphy.response";

const API_KEY = 'Kj70HKkmTOLxhLODk25KOMBe6iAHODuL';

const getRandomGifUrl = async() => {
   const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`) 
   const {data} : GiphyRandomResponse = await response.json() 
    return data.images.original.url
}

const createImageInsideDom = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;
    document.body.append(imgElement);
}

getRandomGifUrl().then(createImageInsideDom)
