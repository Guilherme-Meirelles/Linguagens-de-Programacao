class Figure {
  protected border: number;

  public constructor(b: number) {
    this.border = b;
  }

  public toString(): string {
    return `figure border=${this.border}`;
  }
}

class Circle extends Figure {
  private radius: number;

  constructor(b: number, r: number) {
    super(b);
    this.radius = r;
  }

  public toString(): string {
    return `circle border=${this.border} radius=${this.radius}`;
  }
}

var x: Figure = new Figure(0.6);
console.log(x.toString());
var y: Figure = new Circle(0.8, 1.2);
console.log(y.toString());
