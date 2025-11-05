import  { useState, useRef } from "react";
const displayNumbers = (
  callback: (value: number) => void,
  delay: number
): ReturnType<typeof setInterval> => {
  let count = 1;
  return setInterval(() => {
    callback(count);
    count++;
  }, delay);
};

const AppBT4 = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const handleDisplay = (value: number) => {
    setLogs((prev) => [...prev, `Số thứ tự: ${value}`]);
  };
  const startDisplay = () => {
    if (!intervalRef.current) {
      intervalRef.current = displayNumbers(handleDisplay, 1000);
    }
  };

  const stopDisplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={startDisplay} style={{ marginRight: "10px", padding: "8px 12px" }}>
        Bắt đầu
      </button>
      <button onClick={stopDisplay} style={{ padding: "8px 12px" }}>
        Dừng
      </button>

      <div style={{ marginTop: "15px" }}>
        {logs.map((log, index) => (
          <p key={index}>{log}</p>
        ))}
      </div>
    </div>
  );
};

export default AppBT4;
