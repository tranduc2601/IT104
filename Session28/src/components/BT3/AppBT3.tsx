import{ useState } from "react";
const processArray = (
  arr: number[],
  callback: (value: number, index: number) => void
): void => {
  arr.forEach((value, index) => {
    setTimeout(() => {
      callback(value, index);
    }, (index + 1) * 1000); 
  });
};

const AppBT3 = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const handleProcess = (value: number, index: number) => {
    setLogs((prev) => [...prev, `Phần tử thứ ${index + 1}: ${value}`]);
  };

  const handleClick = () => {
    setLogs([]); 
    const numbers = [1, 2, 3, 4, 5];
    processArray(numbers, handleProcess);
  };
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleClick} style={{ padding: "8px 12px" }}>
        Chạy processArray
      </button>

      <div style={{ marginTop: "15px" }}>
        {logs.map((log, i) => (
          <p key={i}>{log}</p>
        ))}
      </div>
    </div>
  );
};

export default AppBT3;
