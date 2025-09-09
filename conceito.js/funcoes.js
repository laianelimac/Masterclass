// Funções

// Precisar chamar
// Pode ou não receber paramêtros
// Pode ou naão retornar dados

// function gerarNome (nome, sobrenome, idade) {
    // const nome = ['Laiane']
    // const sobrenome = [' Cruz']
    // const idade = 31
    
    // console.log('Nome: ', nome + sobrenome)
    // console.log('Idade: ', idade)
//}

function gerarNome(nome, sobrenome) {
    return 'Nome: ' + nome + sobrenome
}
const nomeGerado = gerarNome('Laiane' , ' Cruz')
console.log(nomeGerado)