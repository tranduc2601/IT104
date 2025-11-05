import React, { useState } from "react";

const Form: React.FC = () => {
  const [text, setText] = useState<string>("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  return (
    <div >
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={text}
        onChange={handleChange}
      />
      <p>{text}</p>
    </div>
  );
};

export default Form;
