const characterNames = ['Goku','Vegeta','Trunks'];

const [p1, p2] = characterNames; // desustructuración de arreglos

const [, , trunks] = characterNames; // desustructuración de arreglos

const returnsArrayFn = () => {
    return ['ABC',123] as const
}

console.log({p1})

console.log({trunks})

const[letras,numeros] = returnsArrayFn()

// tarea

const useState = (valor:string) =>{

    const func = (valor2: string) => {
        console.log(valor2)
    }

    return [valor,func]  as const
}


const [name,setName] = useState('Goku');
console.log(name)
setName('Vegeta');

