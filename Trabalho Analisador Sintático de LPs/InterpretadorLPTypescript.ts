import chalk from "chalk"

interface Variavel{
    name: string
    adress: number
}

interface Function_ {
    name: string
    line_number: number
}


let program: string = `
var a
func f() {
    a = 1
    var b
    b = 5   
}
func g() {
    var c
    var d
    c = 7
    d = 3
}
g()
f()
`
// Variaveis globais
let symbol_table_local: String[] = []
let symbol_table_global:Variavel[] = []
let function_table: Function_[] = []
let memory_adress: number = 0
let verify: boolean = true

function analyze(program: string): boolean{

    // Variaveis auxiliares
    var identificador_global_local: boolean = false // Se é false, então estamos trabalhando com o escopo global, senão estamos trabalhando com um escopo local
    var line_number: number = 0
    var command: string[] = []
    var length: number = 0
    

    for (let line of (program.trim().split('\n'))){
        
        command = line.trim().split(" ") // elementos da linha de um código dentro da lista
        length = command.length  

        if (command[0] == "var" && length == 2){
            if (identificador_global_local == false) {
                if (symbol_table_global.some(symbol => symbol.name == command[1])){
                    console.log(chalk.red(`Variable redefined: ${command[1]}`))
                    verify = false
                }
                else {
                    const symbol: Variavel = {name: command[1], adress: memory_adress}
                    symbol_table_global.push(symbol)
                    memory_adress ++
                }
            }
            else {
                if (symbol_table_global.some(symbol => symbol.name == command[1])){
                    console.log(chalk.red(`Variable has already defined globaly: ${command[1]}`))
                    verify = false
                }
                else if(symbol_table_local.some(symbol => symbol.includes(command[1]))){
                    
                    console.log(chalk.red(`Variable redefined: ${command[1]}`))
                    verify = false
                }
        
                else {
                    symbol_table_local.push(command[1])
                    memory_adress ++
                }
            }
        }
       else if(command[1] == "=" && length == 3){
        if (!(symbol_table_global.some(symbol => symbol.name == command[0]) || symbol_table_local.some(symbol => symbol.includes(command[0])))){
            console.log(chalk.red(`Variable unknown: ${command[0]}`))
            verify = false
            }
        }
        else if (command[0] == "func" && command[2] == "{" && length == 3){
            identificador_global_local = true
            if (function_table.some(func => func.name == command[1])){
                console.log(chalk.red(`Function redefined: ${command[1]}`))
            }
            else {
                let func: Function_ = {name: command[1], line_number: line_number}
                function_table.push(func)
            }
        }
        else if (command[0] == "}" && length == 1){
           console.log(`Clearing local_symbol_table: ${symbol_table_local}`) 
           symbol_table_local.pop()
           identificador_global_local = false
        }
        else if (command[0].endsWith("()") && length == 1){
            if (!(function_table.some(func => func.name == command[0]))){
                console.log(chalk.red(`Function unknown: ${command[0]}`))
                verify = false
            }
        }
        else {
            console.log(chalk.red(`Unmatched ${line}`))
            verify = false
        }
        line_number++
    }
    return verify // Se retornar true, então não houve erros na análise e permite executar a função execute
}

verify = analyze(program)

//criar uma tabela de símbolos para variáveis globais e outra para locais

console.log("\nanalysis ended")
console.log(`\nsymbol_table_global: ${JSON.stringify(symbol_table_global, null, 1)}`)
console.log(`\nsymbol_table_local: [${symbol_table_local}]`)
console.log(`\nfunction_table: ${JSON.stringify(function_table, null, 1)}\n`)


let activation_frame: Variavel[][] = []
let call_stack: number[] = []
let memory: number[] = []



function execute(program: string) :void{

    memory_adress = 0
    var pc:number = 0
    var lines: string[] = program.trim().split("\n")
    var length_code: number = lines.length
    var length: number = 0
    var counter: number = -1
    var adress: number = 0
    var aux: number = 0
    var command: string[] = []

    while (pc < length_code){

        command= lines[pc].trim().split(" ")
        length = command.length
        
        if (command[0]== "var" && length == 2){
            if (symbol_table_global.some(symbol => symbol.name == command[1])){
                memory.push(0)
                memory_adress ++
            }
            else {
                memory.push(0)
                const symbol: Variavel = {name: command[1], adress: memory_adress}
                activation_frame[counter].push(symbol)
                console.log(`Created local ${command[1]} with adress ${memory_adress}`)
                memory_adress ++
            }
        }
        else if(command[1] == "=" && length == 3){
            if (symbol_table_global.some(symbol => symbol.name == command[0])){
                aux = symbol_table_global.findIndex(index => index.name == command[0])
                adress = symbol_table_global[aux].adress
                memory[adress] = +command[2]
                console.log(`${command[0]} at adress ${adress} receives ${command[2]}`)
            }
            else {
                aux = activation_frame[counter].findIndex(index => index.name == command[0])
                adress = activation_frame[counter][aux].adress
                memory[adress] = +command[2]
                console.log(`${command[0]} at adress ${adress} receives ${command[2]}`)
            }
        
        }
        else if(command[0] == "func" && command[2] == "{" && length == 3){
            
            pc ++
            command = lines[pc].trim().split(" ")
            while (command[0] != "}" && pc < length_code){
                pc++
                command = lines[pc].trim().split(" ")
            }
        }
        else if(command[0].endsWith("()") && length == 1){
            call_stack.push(pc)
            console.log(`${command[0]} called in line ${pc}`)
            aux = function_table.findIndex(index => index.name == command[0])
            pc = function_table[aux].line_number
            activation_frame.push([])
            counter ++
        }
        else if (command[0] == "}"){
            console.log(`Memory before removal of local variables: ${memory}`)
            console.log(`Deleting last activation frame: ${JSON.stringify(activation_frame[counter])}`)
            
            for (let c of activation_frame[counter]){
                memory_adress --
                memory.pop()
            }
            activation_frame.pop()
            counter --
            aux = call_stack[call_stack.length - 1]
            pc = aux
            call_stack.pop()
            console.log(`Return to file ${pc}`)
        }   
        pc +=1
    }
    console.log("Execution ended")
}



if (verify){
    execute(program)
}

console.log(`\nmemory: [${memory}]`)
console.log(`\ncall_stack: [${call_stack}]`)
console.log(`\nactivation_frame: ${JSON.stringify(activation_frame)}`)