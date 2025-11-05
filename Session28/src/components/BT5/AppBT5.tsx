import { useState } from "react";
const checkCondition = (
  condition: boolean,
  callback: (result: boolean) => void
): void => {
  setTimeout(() => {
    callback(condition);
  }, 1000);
};

const AppBT5 = () => {
  const [message, setMessage] = useState<string>("");
  const displayResult = (result: boolean) => {
    setMessage(`Điều kiện trả về: ${result}`);
  };
  const handleCheckTrue = () => {
    setMessage("Đang kiểm tra điều kiện...");
    checkCondition(true, displayResult);
  };
  const handleCheckFalse = () => {
    setMessage("Đang kiểm tra điều kiện...");
    checkCondition(false, displayResult);
  };
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleCheckTrue} style={{ marginRight: "10px", padding: "8px 12px" }}>
        Kiểm tra True
      </button>
      <button onClick={handleCheckFalse} style={{ padding: "8px 12px" }}>
        Kiểm tra False
      </button>
      {message && <p style={{ marginTop: "15px" }}>{message}</p>}
    </div>
  );
};

export default AppBT5;
