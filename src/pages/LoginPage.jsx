import { useState } from "react";

function LoginPage({ onLogin }) {
  const [code, setCode] = useState("");

  return (
    <div className="container">
      <h1>My Restaurant</h1>

      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter Code"
      />

      <button onClick={() => onLogin(code)}>
        Login
      </button>

      <div className="keypad">
        {[1,2,3,4,5,6,7,8,9].map((num) => (
          <button
            key={num}
            onClick={() => setCode(code + num)}
          >
            {num}
          </button>
        ))}

        <button onClick={() => setCode("")}>C</button>

        <button onClick={() => setCode(code + "0")}>
          0
        </button>

        <button
          onClick={() => setCode(code.slice(0, -1))}
        >
          ⌫
        </button>
      </div>
    </div>
  );
}

export default LoginPage;