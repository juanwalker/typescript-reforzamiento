interface Person{
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address{
    postalCode: string;
    city: string;
}


const ironMan: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        postalCode: 'ABCD123',
        city: 'New York'
    }
}

// const spiderMan = ironMan; // No es un clon en memoria, está apuntando a la misma referencia
// const spiderMan = { ...ironMan }; // Clon superficial (shallow clone) no clona los valores anidados ejemplo address.city, siguen siendo referencias
const spiderMan = structuredClone(ironMan) // Es un clon profundo (deep clone) clona los valores anidados, ya las propiedades son independientes

spiderMan.firstName = 'Peter'
spiderMan.lastName= 'Parker'
spiderMan.address.city = 'Queens'

console.log(ironMan)
console.log(spiderMan)