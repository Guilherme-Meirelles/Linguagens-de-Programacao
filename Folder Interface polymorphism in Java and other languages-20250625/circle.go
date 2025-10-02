package main
import "fmt"

type Printable interface {
  String() string
}

type Figure struct { border float32 }

func NewFigure(b float32) Figure { // *Figure 
  return Figure{border: b} // &Figure
}

func (f Figure) String() string { // *Figure 
  return fmt.Sprintf("figure border=%g", f.border)
}

type Circle struct {
  Figure
  radius float32
}

func NewCircle(b, r float32) Circle { // *Circle
  return Circle{ // &Circle
    Figure: NewFigure(b),
    radius: r,
  }
}

func (c Circle) String() string {
  return fmt.Sprintf("circle border=%.1f radius=%.1f", c.border, c.radius)
}

func main() {
  var x Printable = NewFigure(0.6) // Printable interface
  fmt.Println(x)
  var y Printable = NewCircle(0.8, 1.2)
  fmt.Println(y)
}
