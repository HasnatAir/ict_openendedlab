const box1 = document.getElementById("marks1");
const box2 = document.getElementById("marks2");
const box3 = document.getElementById("marks3");
const calcBtn = document.getElementById("calcBtn");
const result = document.getElementById("result");
calcBtn.addEventListener("click", () => {
 // Step 1: read the marks (a box gives text, so we turn it into a number)
 const m1 = Number(box1.value);
 const m2 = ______;
 const m3 = ______;
 // Step 2: calculate
 const total = m1 + m2 + m3;
 const average = ______;
 // Step 3: find the grade
 let grade = "";
 if (average >= 80) {
 grade = "A";
 } else if (average >= 65) {
 grade = "B";
 } else if (______) {
 grade = "C";
 } else {
 grade = "F";
 }
 // Step 4: show the result
 result.textContent = "Total: " + total + " | Average: " + average.toFixed(2) + " | Grade: " +
grade;
 // Q3b, Q3c and Q3d: write your own code below (and above where needed)
});