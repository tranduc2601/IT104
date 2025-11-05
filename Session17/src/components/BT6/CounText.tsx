import React, { useState } from "react";

function CounText() {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <textarea
        value={text}
        onChange={handleChange}
        rows="4"
        cols="50"
        placeholder="Nhập đoạn văn bản tại đây..."
        style={{ display: "block", marginBottom: "10px" }}
      />
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}

export default CounText;
