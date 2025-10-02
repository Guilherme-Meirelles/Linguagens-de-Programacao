#include <iostream>

class Figure {
  public:
    float border;
    Figure(float b) {
      border = b;
    }
    virtual std::ostream& print(std::ostream& os) const {
      return os << "figure border=" << border;
    }
};

std::ostream& operator<<(std::ostream& os, const Figure& f) {
  return f.print(os);
}

class Circle : public Figure {
  public:
    float radius;
    Circle(float b, float r) : Figure(b) {
      radius = r;
    }
    virtual std::ostream& print(std::ostream& os) const {
      return os << "circle border=" << border << " radius=" << radius;
    }
};

int main() {
  Figure x = Figure(0.6);
  std::cout << x << std::endl;
  Figure y = Circle(0.8, 1.2);
  std::cout << y << std::endl << std::endl; // does not work!

  Figure *z = new Figure(0.6);
  std::cout << *z << std::endl;
  Figure *w = new Circle(0.8, 1.2);
  std::cout << *w << std::endl;
}
