import { useState } from "react";
const calculate = (
  a: number,
  b: number,
  callback: (result: number) => void
): void => {
  const sum = a + b;
  callback(sum);
};

const AppBT1 = () => {
  const [numA, setNumA] = useState<number>(0);
  const [numB, setNumB] = useState<number>(0);
  const [result, setResult] = useState<number | null>(null);
  const handleResult = (sum: number): void => {
    setResult(sum);
  };

  const handleCalculate = () => {
    calculate(numA, numB, handleResult);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          value={numA}
          onChange={(e) => setNumA(Number(e.target.value))}
          placeholder="Nhập số A"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="number"
          value={numB}
          onChange={(e) => setNumB(Number(e.target.value))}
          placeholder="Nhập số B"
          style={{ padding: "5px" }}
        />
      </div>

      <button onClick={handleCalculate} style={{ padding: "8px 12px" }}>
        Tính tổng
      </button>

      {result !== null && (
        <p style={{ marginTop: "15px" }}>Kết quả: {result}</p>
      )}
    </div>
  );
};

export default AppBT1;
