const output = document.querySelector("#output");

// let and const
const name = "Alex";
let age = 16;
age = 17;

// arrow function
const greet = (user) => {
  return `Hello, ${user}!`;
};

// object
const user = {
  username: "Alex",
  country: "Estonia"
};

// destructuring
const { username, country } = user;

// arrays and spread operator
const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4, 5];

// class
class Student {
  constructor(name, course) {
    this.name = name;
    this.course = course;
  }

  introduce() {
    return `${this.name} is learning ${this.course}`;
  }
}

const student1 = new Student("Alex", "JavaScript");

// output everything
const result = `
Name: ${name}
Age: ${age}

Greeting: ${greet(name)}

Destructured username: ${username}
Country: ${country}

Array with spread: ${newNumbers.join(", ")}

Class example: ${student1.introduce()}
`;

output.textContent = result;