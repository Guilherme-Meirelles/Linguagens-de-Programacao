

x = [('Marco', 32), ('Ana', 45), ('Samuel', 15),('Joana', 27)] 

y =  [['X', 3], ['Z', 1], ['X', 1], ['Z', 2], ['X',2]] 
x = [('Marco', 32), ('Ana', 45), ('Samuel', 15),('Joana', 27)] 
def ordena(pessoa):
    pessoa.sort(key = lambda x: x[1])
    print(pessoa)

ordena(x)

def ordena2(simbolos):
    simbolos.sort(key = lambda x: (x[0], x[1]))
    print(simbolos)

ordena2(y)

def ordena3(simbolos):
    simbolos.sort(key = lambda x: (x[0], -x[1]))
    print(simbolos)