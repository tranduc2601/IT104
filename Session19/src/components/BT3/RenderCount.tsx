import { useEffect, useRef, useState } from "react";

const RenderCounter = () => {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);      // Lưu số lần re-render (không gây re-render)
  const isFirst = useRef(true);       // Bỏ qua lần render đầu

  // Tăng renderCount sau MỌI lần re-render (không tính lần mount đầu)
  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    renderCount.current += 1;
  });

  return (
    <div className="card">
      <h2>Component Render Counter</h2>

      <label htmlFor="rc-input">Input:</label>{" "}
      <input
        id="rc-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập gì đó..."
      />

      <p style={{ marginTop: 12 }}>
        Component đã render: <b>{renderCount.current}</b> lần
      </p>
    </div>
  );
};

export default RenderCounter;
