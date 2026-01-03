// problem 1
type Person = {
  name: string;
  age: number;
  gender: "male" | "female";
};

const people: Person[] = [
  { name: "Siddik", age: 25, gender: "male" },
  { name: "Sara", age: 22, gender: "female" },
  { name: "Arif", age: 30, gender: "male" },
  { name: "Muna", age: 28, gender: "female" }
];

const getMaleNames = (arr: Person[]): string[] => {
  return arr
    .filter((person) => person.gender !== "female")
    .map((person) => person.name);
};

console.log("Male Names:", getMaleNames(people));


// problem 2
type Book = {
  title: string;
  author: string;
  year: number;
};

const books: Book[] = [
  { title: "Node.js Guide", author: "Dev", year: 2021 },
  { title: "Mastering TS", author: "Siddik", year: 2023 }
];

const getBookTitles = (arr: Book[]): string[] => {
  return arr.map((book) => book.title);
};

console.log("Book Titles:", getBookTitles(books));

// problem 3
const square = (n: number): number => n * n;
const double = (n: number): number => n * 2;
const addFive = (n: number): number => n + 5;

// Composed function: addFive(double(square(n)))
const composedFunction = (n: number): number => addFive(double(square(n)));

console.log("Composed Result:", composedFunction(3)); // (3*3)*2+5 = 23

// problem 4
type Car = {
  make: string;
  model: string;
  year: number;
};

const cars: Car[] = [
  { make: "Toyota", model: "Corolla", year: 2015 },
  { make: "Honda", model: "Civic", year: 2012 },
  { make: "Tesla", model: "Model 3", year: 2022 }
];

const sortCarsByYear = (arr: Car[]): Car[] => {
  return [...arr].sort((a, b) => a.year - b.year);
};

console.log("Sorted Cars:", sortCarsByYear(cars));
// problem 5
const updateAge = (arr: Person[], personName: string, newAge: number): Person[] => {
  return arr.map((person) =>
    person.name === personName ? { ...person, age: newAge } : person
  );
};

console.log("Updated Age List:", updateAge(people, "Siddik", 26));

// problem 6
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8];

const sumEvenNumbers = (arr: number[]): number => {
  return arr.reduce((acc, curr) => (curr % 2 === 0 ? acc + curr : acc), 0);
};

console.log("Sum of Even Numbers:", sumEvenNumbers(numbers));

// problem 7
const duplicates: number[] = [1, 2, 2, 3, 4, 4, 5, 1];

const getUniqueNumbers = (arr: number[]): number[] => {
  return [...new Set(arr)];
};

console.log("Unique Values:", getUniqueNumbers(duplicates));