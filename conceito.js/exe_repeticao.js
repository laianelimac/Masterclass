// Exercicio 1 - Estrutura de Repetição

// Pecorrer uma lista de nomes, contendo os nomes:
// Eduardo, Maria, Fernando, João e Francisco
// Número da execução, começando com 1
// Nome que está sendo executado
// Separadores

//Execução:1 
// Nome: Eduardo
// -----------------

const nomes = ['Eduardo', 'Maria', 'Fernando', 'João', 'Francisco']

nomes.forEach((nome, indice) => {
    console.log('Execução: ', indice + 1)
    console.log('Nome: ' + nome)
    console.log('----------------')
})
