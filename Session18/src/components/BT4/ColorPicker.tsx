import React, { useState, useCallback } from "react";

const ColorPicker: React.FC = () => {
  const [color, setColor] = useState("#000000"); // màu mặc định là đen

  const handleChangeColor = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    []
  );

  return (
    <div style={{ border: "1px solid black", width: "250px", padding: "10px" }}>
      <div>
        <label>Màu người dùng chọn:</label>
        <br />
        <input
          type="color"
          value={color}
          onChange={handleChangeColor}
          style={{ marginTop: "5px" }}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Màu hiển thị:</label>
        <div
          style={{
            width: "100%",
            height: "50px",
            border: "1px solid black",
            backgroundColor: color,
          }}
        ></div>
      </div>
    </div>
  );
};

export default ColorPicker;
