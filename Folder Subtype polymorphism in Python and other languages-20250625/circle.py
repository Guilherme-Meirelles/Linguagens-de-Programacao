class Figure:
  def __init__(self, b: float):
    self.border = b

  def __repr__(self) -> str:
    return f'figure border={self.border}'

class Circle(Figure):
  def __init__(self, b: float, r: float):
    super().__init__(b)
    self.radius = r

  def __repr__(self) -> str:
    return f'circle border={self.border} radius={self.radius}'

x: Figure = Figure(0.6)
print(x)
y: Figure = Circle(0.8, 1.2)
print(y)
