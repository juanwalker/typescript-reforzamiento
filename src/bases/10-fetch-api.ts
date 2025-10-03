import type { GiphyRandomResponse } from "./data/giphy.response";

const API_KEY = 'Kj70HKkmTOLxhLODk25KOMBe6iAHODuL';

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`)

//Forma tradicional de hacerlo
// myRequest.then( 
//     (response) => {
//         console.log(response)
//         response.json().then((data) =>{
//             console.log(data)
//         })
//     })
//     .catch( 
//     (err) => {
//         console.error(err)
//     })

// Promesas en cadena
// myRequest
// .then((response) => response.json())
// .then((data) => console.log(data))
// .catch((err) => {
//     console.error(err)
// })




myRequest
.then((response) => response.json())
.then(({data}: GiphyRandomResponse)  => {

    const imageUrl = data.images.original.url;
    createImageInsideDom(imageUrl)


})
.catch((err) => {
    console.error(err)
})


const createImageInsideDom = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;
    document.body.append(imgElement);
}


