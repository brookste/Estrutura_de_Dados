import { Queue } from "./queue";
import input = require('readline-sync');

const fila = new Queue<string>()
let number, name

while(number != 0){
    console.log("*************** MENU ***************")
console.log("1 - Adicionar cliente na fila")
console.log("2 - Listar todos os clientes")
console.log("3 - Retirar cliente da fila")
console.log("0 - Sair")

number = input.questionInt(`Digite a opcao desejada: `, {limitMessage: `Digite uma opcao valida!`})

    switch(number){
        case 1:
            name = input.question("Digite o nome do cliente: ", {limitMessage: "Digite um nome valido!"})
            fila.enqueue(name)
            console.log("Cliente adicionado! \n")
            break

        case 2:
            if(fila.isEmpty()){
                console.log("A lista está vazia! \n")
            }
            else {    
                console.log(`Lista dos clientes que aguardam atendimento: \n`)
                console.log(fila.printQueue())
            }
            break

        case 3:
            
            console.log("Chamar o próximo cliente: \n")
            console.log(fila.dequeue())
            break
        
        case 0: 
        console.log("Saindo...")
        break
        
        default:
            console.log("A opcao é invalida", {limitMessage: "Digite uma opcao valida!"})
    }
}       

