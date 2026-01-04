// 2-masala
// class BankAccount {
//   constructor(balance = 0) {
//     this.balance = balance;
//   }

//   deposit(amount) {
//     this.balance += amount;
//   }

//   withdraw(amount) {
//     if (amount <= this.balance) {
//       this.balance -= amount;
//     } else {
//       console.log("Pul yetarli emas");
//     }
//   }
// }

// const account = new BankAccount(500);
// account.deposit(200);
// account.withdraw(1000);
// console.log(account.balance);


// 3-masala
// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }

//   area() {
//     return this.width * this.height;
//   }

//   perimeter() {
//     return 2 * (this.width + this.height);
//   }
// }

// const rect = new Rectangle(5, 10);
// console.log(rect.area());
// console.log(rect.perimeter());


// 4-masala
// class Student {
//   constructor(name, id, grades) {
//     this.name = name;
//     this.id = id;
//     this.grades = grades;
//   }

//   calculateAverage() {
//     let sum = this.grades.reduce((a, b) => a + b, 0);
//     return sum / this.grades.length;
//   }
// }

// const student = new Student("Ali", 1, [80, 90, 100]);
// console.log(student.calculateAverage());


// 5-masala
// class Clock {
//   displayTime() {
//     console.log(new Date().toLocaleTimeString());
//   }
// }

// const clock = new Clock();
// clock.displayTime();


// 6-masala
// class Employee {
//   constructor(name, position, salary) {
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
//   }

//   giveRaise(percent) {
//     this.salary += this.salary * percent / 100;
//   }
// }

// const emp = new Employee("John", "Developer", 1000);
// emp.giveRaise(10);
// console.log(emp.salary);


// 7-masala
// class Order {
//   constructor() {
//     this.items = [];
//   }

//   addItem(item, quantity) {
//     this.items.push({ item, quantity });
//   }

//   removeItem(item) {
//     this.items = this.items.filter(i => i.item !== item);
//   }

//   calculateTotal() {
//     return this.items.length;
//   }
// }

// const order = new Order();
// order.addItem("Book", 2);
// order.addItem("Pen", 5);
// console.log(order.calculateTotal());


// 8-masala
// class Calculator {
//   add(a, b) { return a + b; }
//   subtract(a, b) { return a - b; }
//   multiply(a, b) { return a * b; }
//   divide(a, b) { return b === 0 ? "Xato" : a / b; }
// }

// const calc = new Calculator();
// console.log(calc.add(5, 3));


// 9-masala
// class Stack {
//   constructor() {
//     this.items = [];
//   }

//   push(item) {
//     this.items.push(item);
//   }

//   pop() {
//     return this.items.pop();
//   }

//   isEmpty() {
//     return this.items.length === 0;
//   }
// }

// const stack = new Stack();
// stack.push(1);
// stack.push(2);
// console.log(stack.pop());


// 10-masala
// class Vehicle {
//   constructor(speed) {
//     this.speed = speed;
//   }
// }

// class Car extends Vehicle {
//   constructor(speed, fuel) {
//     super(speed);
//     this.fuel = fuel;
//   }
// }

// const car = new Car(120, "Petrol");
// console.log(car.speed, car.fuel);