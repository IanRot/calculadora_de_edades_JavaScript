let name = prompt("What is your name?", "")
let actualAge = new Date().getFullYear();
let ageInfo = Number(prompt("When you were born", 0));
let personAge = actualAge - ageInfo;

alert(`Hello ${name}, You have ${personAge} years`);


