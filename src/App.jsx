import { useState } from "react";
import "./App.css";

function App() {
  const [result, setResult] = useState("");

  function getGrade(avg) {
    if (avg >= 90) return "A+";
    else if (avg >= 80) return "A";
    else if (avg >= 70) return "B";
    else if (avg >= 60) return "C";
    else if (avg >= 50) return "D";
    else return "F";
  }

  function calculateMarks() {
    let subjects = Number(prompt("Enter number of subjects"));

    let total = 0;

    for (let i = 1; i <= subjects; i++) {
      let mark = Number(prompt(`Enter marks for Subject ${i}`));
      total += mark;
    }

    let average = total / subjects;
    let grade = getGrade(average);

    setResult(`
Total Marks : ${total}
Average     : ${average.toFixed(2)}%
Grade       : ${grade}
`);
  }

  return (
    <div className="container">
      <h1>Student Marks and Grade Calculator</h1>

      <button onClick={calculateMarks}>
        Calculate Result
      </button>

      <pre>{result}</pre>
    </div>
  );
}

export default App;