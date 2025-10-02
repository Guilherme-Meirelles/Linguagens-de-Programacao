function Figure(b) {
  this.border = b;
}

Figure.prototype.toString = function() {
  return 'figure border=' + this.border;
};

function Circle(b, r) {
  Figure.call(this, b);
  this.radius = r;
}

Circle.prototype = Object.create(Figure.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.toString = function() {
  return 'circle border=' + this.border + ' radius=' + this.radius;
};

x = new Figure(0.6);
console.log(x.toString());

y = new Circle(0.8, 1.2);
console.log(y.toString());
