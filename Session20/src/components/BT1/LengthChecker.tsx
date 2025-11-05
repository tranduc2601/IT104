import { useState } from "react";

const LengthChecker = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <div style={{ margin: "20px", alignItems: "center", display: "flex", flexDirection: "column" }}>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        placeholder="Nhập vào đây"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      {inputValue.length > 5 && (
        <p style={{ color: "red", marginTop: "8px", border: "1px solid red", padding: "8px", width: "250px" }}>
          Chuỗi nhập vào dài hơn 5 ký tự!
        </p>
      )}
    </div>
  );
};

export default LengthChecker;
