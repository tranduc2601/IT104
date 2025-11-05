import React, { useState } from "react";

const Toggle = () => {
  const [show, setShow] = useState(false);

  const handleToggle = () => {
    setShow(!show);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <button onClick={handleToggle}>
        {show ? "Ẩn" : "Hiện"}
      </button>

      {show && <h2>Tiêu đề văn bản</h2>}
    </div>
  );
};

export default Toggle;
