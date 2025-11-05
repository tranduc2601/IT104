import { useState } from "react";

const delayedCallback = (
  callback: () => void,
  delay: number
): void => {
  setTimeout(() => {
    callback();
  }, delay);
};

const AppBT2 = () => {
  const [message, setMessage] = useState<string>("");
  const showMessage = () => {
    setMessage("Callback đã được thực thi sau 2 giây!");
  };

  const handleClick = () => {
    setMessage("Đang chờ callback...");
    delayedCallback(showMessage, 2000); 
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleClick} style={{ padding: "8px 12px" }}>
        Chạy callback sau 2 giây
      </button>
      {message && <p style={{ marginTop: "15px" }}>{message}</p>}
    </div>
  );
};

export default AppBT2;
