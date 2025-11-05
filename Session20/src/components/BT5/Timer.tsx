import { useState, useEffect } from "react";

const Timer = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Timer bắt đầu chạy...");

    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
      console.log("Timer đã được dọn dẹp (clearInterval).");
    };
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Bộ đếm thời gian</h2>
      <p>Đã đếm: {count} giây</p>
    </div>
  );
};

export default Timer;
