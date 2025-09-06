"use strict";

let number1 = 25;
let number2 = 80;
let sum = number1 + number2;
console.log("The sum of", number1, "and", number2, "is", sum);

// let name = "";
// console.log("My name is", name);

// let Praise = {
//   name: "KLCTECHBOOTCAMP",
//   location: "Kuala Lumpur",
//   established: 2023,
// };
// console.log(Praise.established);

// let fruits = ["apple", "banana", "cherry"];
// console.log(fruits[1]);

// fruits.push("date");
// console.log(fruits);

// fruits.pop();
// console.log(fruits);

// function greet(name) {
//   return "Hello, " + name + "!";
// }
// console.log(greet("Alice"));
// console.log(greet("Bob"));
// console.log(greet("Charlie"));
// console.log(greet("Diana"));

// function multiply(a, b) {
//   return a * b;
// }
// console.log("5 multiplied by 3 is", multiply(5, 3));
// console.log("7 multiplied by 4 is", multiply(7, 4));
// console.log("9 multiplied by 6 is", multiply(9, 6));
// console.log("12 multiplied by 8 is", multiply(12, 8));

// const greet = (name) => `Hello,  ${name} !`;
// console.log(greet("Alice"));
// console.log(greet("Bob"));
// console.log(greet("Charlie"));
// console.log(greet("Diana"));

// document.getElementById("main") = "Hello, KLCTECHBOOTCAMP!";
// document.getElementById("main").style.color = "blue";
// document.getElementById("main").style.fontSize = "2rem";
// document.getElementById("main").style.textAlign = "center";
// document.querySelector(".intro").innerText =
//   "Welcome to my bio page. I am excited to share more about myself!";
// document.querySelector(".intro").style.fontStyle = "italic";
// document.querySelector(".intro").style.marginTop = "1rem";

// GamepadButton.addEvntListener("click", function () {
//   alert("Button Clicked!");
// });

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  navToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
});
