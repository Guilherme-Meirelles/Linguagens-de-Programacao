interface Printable {
  public String toString();
}

public class Figure implements Printable {
  protected float border;

  public Figure(float b) {
    border = b;
  }
  
  public String toString() {
    return "figure border=" + border;
  }
  
  static class Circle extends Figure { // implements Printable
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
    Printable x = new Figure(0.6f); // Printable interface
    System.out.println(x);
    Printable y = new Circle(0.8f, 1.2f);
    System.out.println(y);
  }
}
