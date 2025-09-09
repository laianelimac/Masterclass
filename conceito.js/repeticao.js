// repetição por array

//array.forEach(element => {
    //});

const cidade = ['São Paulo', 'João Pessoa', 'Fortaleza']

cidade.forEach((elemento, index) => {
    //console.log('Execução número: ' + index)
    //console.log(elemento)
})

// for normal
// for (let index = 0; indice < 10; index++) {
//}

for (let indice = 0; indice < cidade.length; indice++) {
    console.log(cidade[indice])
}