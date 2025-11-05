import { useState } from "react";

const NameState = () => {
  const [name] = useState("Nguyễn Văn A");

  return (
    <div>
      <h2>Họ và tên: {name}</h2>
    </div>
  );
};

export default NameState;
