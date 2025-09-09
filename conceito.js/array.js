const paises = ['Brasil', 'Peru', 'Alemanha'] // lista de dados

// console.log(paises[1]) // acessando uma posição do array
// console.log(paises.length) // tamanho do array

// Misturando string + array
console.log('Acessando a posição:' + paises[0])
console.log('Tamanho do array:', paises.length)

//Operações com array
paises.push('USA') // adiciona no final do array
paises.pop() // remove o ultimo elemento
paises.unshift('Chile') // adicione no inicio do array
paises.shift() //remove no inicio do array


console.log(paises)