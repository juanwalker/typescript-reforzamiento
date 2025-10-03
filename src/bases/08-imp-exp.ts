import { heroes,type Hero, type Owner } from "./data/heroes.data"


const getHeroBydId = (id:number): Hero => {
    const hero = heroes.find((hero) =>{
    return hero.id === id
    })

    // if (!hero){
    //     throw new Error(`No existe un héroe con el id ${id}`)
    // }

    return hero;
}

// console.log(getHeroBydId(1))


export const getHeroesByOwner = (owner:Owner) => {
    const heroesByOwner = heroes.filter((hero) =>{
         return hero.owner === owner
    })
    return heroesByOwner;
}

console.log(getHeroesByOwner('Marvel'))