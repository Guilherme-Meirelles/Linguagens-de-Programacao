import doctest


class Real:



    def __init__(self, numerador, denominador):

        self.numerador = numerador
        self.denominador = denominador
        self.valor = numerador/denominador
    
    def mmc(self, real):

        den1 = self.denominador
        den2 = real.denominador
        i = 2
        aux = 1
        while (den1 > i and den2 > i):

            if (den1 % i == 0 and den2 % i == 0):
                aux = i
            i += 1
        
        return den1 * den2 // aux
    
    def simplificar(self):

        i = 2
        aux = 1
        num = self.numerador
        if (num < 0):
            num = num * -1

        while (num >= i and self.denominador >= i):

            if (self.numerador % i == 0 and self.denominador % i == 0):

                aux = i
            i += 1

        self.numerador = self.numerador // aux
        self.denominador = self.denominador // aux
        self.valor = self.numerador / self.denominador
        

    def proporcao(self, real, den):

        aux = den // self.denominador
        aux2 = den // real.denominador
        self.numerador = self.numerador * aux
        self.denominador = den
        real.numerador = real.numerador * aux2
        real.denominador = den

    def imprimir(self):
        
        self.simplificar()
        print(f"{self.numerador}/{self.denominador}")
    
    def soma(self, real):

        den = self.mmc(real)
        self.proporcao(real, den)

        self.numerador = self.numerador + real.numerador
        self.valor = self.numerador / self.denominador
        
    
    def sub(self, real):

        den = self.mmc(real)
        self.proporcao(real, den)

        self.numerador = self.numerador - real.numerador
        self.valor = self.numerador / self.denominador

    def mul(self, real):

        self.numerador = self.numerador * real.numerador
        self.denominador = self.denominador * real.denominador
        self.valor = self.numerador/ self.denominador

    def div(self, real):

        self.numerador = self.numerador * real.denominador
        self.denominador = self.denominador * real.numerador
        self.valor = self.numerador / self.denominador

    def neg(self):

        self.numerador = self.numerador * -1
        self.valor = self.numerador / self.denominador

        
x = Real(3,4)
y = Real(5,6)

y.soma(x)
y.sub(Real(1,12))
y.neg()
y.imprimir()
x.mul(Real(4,3))
x.div(Real(1,2))
x.imprimir()
        


class Rational:

    '''
    >>> str(Rational(1,-2)) == "-1/2"
    True

    >>> str(Rational(2, -4)) == "-1/2"
    True

    >>> str(- Rational(-3, 5)) == "3/5"
    True

    >>> str(Rational(3, 4) + Rational(1, 4)) == "1/1"
    True

    >>> str(Rational(3, 4) - Rational(1, 4)) == "1/2"
    True

    >>> str(Rational(2, 3) * Rational(1, 4)) == "1/6"
    True

    >>> str(Rational(1, 4) / Rational(1, 5)) == "5/4"
    True

    >>> str(Rational(3)) == '3/1'
    True

    >>> str(Rational(1/4) + 1)
    '5/4'
    '''

    def __init__(self, numerador, denominador = 1):

        self.numerador = numerador
        self.denominador = denominador
        
    
    def mmc(self, real):

        den1 = real.denominador
        den2 = self.denominador
        i = 2
        aux = 1
        while (den1 > i and den2 > i):

            if (den1 % i == 0 and den2 % i == 0):
                aux = i
            i += 1
        
        return den1 * den2 // aux
    
    def simplificar(self):

        i = 2
        aux = 1
        num = self.numerador
        if (num < 0):
            num = num * -1

        while (num >= i):

            if (self.numerador % i == 0 and self.denominador % i == 0):

                aux = i
            i += 1

        self.numerador = self.numerador // aux
        self.denominador = self.denominador // aux
        

    def proporcao(self, real1, den):

        aux = den // real1.denominador
        aux2 = den // self.denominador
        real1.numerador = real1.numerador * aux
        real1.denominador = den
        self.numerador = self.numerador * aux2
        self.denominador = den

    def imprimir(self):
        
        self.simplificar()
        print(f"{self.numerador}/{self.denominador}")

    def __repr__(self):
        
        if (self.denominador < 0):
            self.denominador *= -1
            self.numerador *= -1
        self.simplificar()
        return f"{self.numerador}/{self.denominador}"
    
    def __add__(self, real1):

        if type(real1) == int:
            den = self.denominador
            aux = real1 * den
            num = self.numerador + aux

        else:
            den = self.mmc(real1)
            self.proporcao(real1, den)

            num = self.numerador + real1.numerador
        return Rational(num, den)
        
    
    def __sub__(self, real1):

        den = self.mmc(real1)
        self.proporcao(real1, den)

        num = self.numerador - real1.numerador
        return Rational(num, den)

    def __mul__(self, real1):

        num = self.numerador * real1.numerador
        den = self.denominador * real1.denominador
        return Rational(num, den)

    def __truediv__(self, real1):

        num = self.numerador * real1.denominador
        den = self.denominador * real1.numerador
        return Rational(num,den)

    def __neg__(self):

        num = self.numerador * -1
        return Rational(num, self.denominador)
    




real = Rational(2,4) + 1
print(real)
        



    