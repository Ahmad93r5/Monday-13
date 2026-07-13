import { useMemo, useState } from "react";

const calculation = () => { // yaha parentesis ma agr mode pass krty then calcul.. bar bar hoti
  console.log("Calculation runing");

  //  calculation
  let temp = 0;
  for (let i = 0; i < 100000000; i++) {
    temp += i % 2 === 0 ? 1 : -1;
  }

  // 1 to 500 list
  let result = [];

  for (let i = 1; i <= 500; i++) {
    result.push(`${i} Time Print`);
  }

  return result;
};

export const UseMemo = () => {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

const memoizedResult = useMemo(() => calculation(), []); //if ider koi dependecy dalty like (mode) then calculation bar bar hogi
  return (
    <div
    
    >
      <button onClick={toggleMode}>
        Switch to {mode === "light" ? "dark" : "light"} mode
      </button>

      <p>Current Mode: {mode}</p>

      {memoizedResult.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
};