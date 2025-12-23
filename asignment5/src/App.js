
import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [result, setResult] = useState(0);

  return (
    <div>
      <input
        type="number"
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Enter first number"
      />

      <br /><br />
      <input
        type="number"
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Enter second number"
      />

      <br /><br />

      <button onClick={() => setResult(Number(num1) + Number(num2))}>
        Add
      </button>

      <br /><br />
      <button onClick={() => setResult(Number(num1) - Number(num2))}>
        Subtract
      </button>

      <br /><br />
      <button onClick={() => setResult(Number(num1) * Number(num2))}>
        Multiply
      </button>

      <br /><br />
      <button onClick={() => setResult(Number(num1) / Number(num2))}>
        Divide
      </button>

      <br /><br />
      <div>
        <h3>Result: {result}</h3>
      </div>
    </div>
  );
}

export default Calculator;



