
// Task 1: Create and manipulate array
let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");
fruits.shift();
fruits.unshift("grape")
console.log("Fruits:", fruits);

// Task 2: Create and search array
let colors = ["red", "blue", "green", "blue", "yellow"];
let includesResult = colors.includes("blue");
let firstIndex = colors.indexOf("blue");
let lastIndex = colors.lastIndexOf("blue");
console.log("Blue is included and first and last indexes of blue:", [includesResult, firstIndex, lastIndex]);

// Task 3: Create and combine arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allTeams = teamA.concat(teamB);
allTeams.push("Eve");
console.log("All teams:", allTeams);

// Task 4: Create and splice array
let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1, 3);
numbers.splice(numbers.length - 2, 2, 60, 70);
console.log("middleNumbers:", middleNumbers);
console.log("numbers:", numbers);

// Task 5: Create and rearrange array
let scores = [85, 70, 95, 60, 75];
scores.sort((a, b) => a - b);
scores.reverse();
console.log("Sorted and reversed scores:", scores);