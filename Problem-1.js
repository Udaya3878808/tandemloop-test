class Calculator {
  constructor(a, b) {
    (this.a = a), (this.b = b);
  }

  operator(operation) {
    switch (operation) {
      case "add":
        return `Add ${this.a + this.b}`;
      case "sub":
        return `Sub ${this.a - this.b}`;
      case "multi":
        return `Multi ${this.a * this.b}`;
      case "div":
        return this.b === 0
          ? "Error: Division by zero"
          : `Div ${this.a / this.b}`;
      default:
        "invaild operation";
    }
  }
}

const calc = new Calculator(10, 0);
console.log(calc.operator("add"));
console.log(calc.operator("sub"));
console.log(calc.operator("multi"));
console.log(calc.operator("div"));
