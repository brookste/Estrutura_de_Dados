import input = require('readline-sync');
import { Stack } from "./stack";

const pilha = new Stack<string>();
let number, livro

    while(number != 0){
        console.log("*************** MENU ***************")
console.log("1 - Adicionar um novo livro na pilha")
console.log("2 - Listar todos os livros")
console.log("3 - Retirar um livro da pilha")
console.log("0 - Sair")

number = input.questionInt("Digite a opcao desejada: ")

    switch(number){
        case 1: 
            livro = input.question("\n Digite o nome de um livro: \n")
            pilha.push(livro)
            console.log("\n livro adicionado! \n")
            break
        
        case 2:
            if (pilha.isEmpty()){
                console.log("\n A pilha está vazia! \n")
            }
            else {
                console.log("\n Todos os livros disponiveis: \n")
                console.log(pilha.printStack())
            }
            break

        case 3:
            console.log("\n Um livro foi retirado da pilha! \n")
            console.log(pilha.pop())
            break

        case 0:
            console.log("\n O programa foi encerrado. Saindo...")

            default:
            console.log("\n A opcao é invalida! \n", {limitMessage: "\n Digite uma opcao valida!\n"})
    }
}

