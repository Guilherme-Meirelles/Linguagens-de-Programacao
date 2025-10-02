using System;

public class Figure {
  protected float border;
  
  public Figure(float b) {
    border = b;
  }
  
  public override string ToString() {
    return $"figure border={border}";
  }
}

public class Circle : Figure {
  private float radius;
  
  public Circle(float b, float r) : base(b) {
    radius = r;
  }
  
  public override string ToString() {
    return $"circle border={border} radius={radius}";
  }
  
  public static void Main() {
    Figure x = new Figure(0.6f);
    Console.WriteLine(x);
    Figure y = new Circle(0.8f, 1.2f);
    Console.WriteLine(y);
  }
}
