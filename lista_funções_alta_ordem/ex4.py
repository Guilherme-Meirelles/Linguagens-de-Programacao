x = ['banana', 'apple', 'orange', 'lemon']

def maiuscula(frutas: list[str]):
    
    frutas2 = map(lambda x: x.capitalize(), frutas)
    print(list(frutas2))

maiuscula(x)