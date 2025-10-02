public class Figure {
  protected float border;

  public Figure(float b) {
    border = b;
  }
  
  public String toString() {
    return "figure border=" + border;
  }
  
  static class Circle extends Figure {
    private float radius;
    
    public Circle(float b, float r) {
      super(b);
      radius = r;
    }

    public String toString() {
      return "circle border=" + border + " radius=" + radius;
    }
  }
  
  public static void main(String[] args) {
    Figure x = new Figure(0.6f);
    System.out.println(x);
    Figure y = new Circle(0.8f, 1.2f);
    System.out.println(y);
  }
}
