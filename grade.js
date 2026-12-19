// grade.js - grade for a score from 0 to 100
// Usage: node grade.js <score>   (default score is 87)
const score = process.argv[2] !== undefined ? Number(process.argv[2]) : 87;

if (Number.isNaN(score) || score < 0 || score > 100) {
  console.log("Error: score must be a number from 0 to 100");
  process.exit(1);
}

let grade;

// Narrowest condition first: start from the highest grade
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else if (score >= 41) {
  grade = "FX";
} else {
  grade = "F";
}

// Passing score is 51
const result = score >= 51 ? "passed" : "not passed";

let message;

switch (grade) {
  case "A":
    message = "Excellent!";
    break;
  case "B":
    message = "Very good!";
    break;
  case "C":
    message = "Good job.";
    break;
  case "D":
    message = "Satisfactory.";
    break;
  case "E":
    message = "Barely passed, keep working.";
    break;
  case "FX":
    message = "Not passed, you can retake the exam.";
    break;
  case "F":
    message = "Not passed, you need to study the course again.";
    break;
  default:
    message = "Unknown grade.";
    break;
}

console.log(`Score: ${score} | Grade: ${grade} | Result: ${result} | ${message}`);