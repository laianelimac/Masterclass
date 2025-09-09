// Exercicio 2 - Estrutura de Decisão

// Percorrer uma lista de cidades
// Contendo = ['São Paulo', 'Rio de Janeiro', 'Floripa', 'Recife']
// Para cada item verificar se Florianópolis está presente na lista
// Printar nome da cidade
// Caso esteja, avisar
// Caso não esteja, avisar também
// Número da Execução

// Execução: 1
// Cidade: São Paulo
// Encontrado / Não Encontrado
// ------------

const cidades = ['São Paulo', 'Rio de Janeiro', 'Floripa', 'Recife']

cidades.forEach((cidade, indice) => {
    console.log('Execução: ', indice + 1)
    console.log('Cidade: ',  cidade)

    if(cidade == 'Floripa') {
        console.log('Encontrado')
    } else {
        console.log('Não Encontrado')
    }
    console.log('------------------------')
})