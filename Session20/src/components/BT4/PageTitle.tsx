import { useState, useEffect } from "react";

const PageTitle = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    if (name) {
      document.title = `Chào mừng ${name} đến với ứng dụng của chúng tôi!`;
    } else {
      document.title = "Chào mừng bạn đến với ứng dụng của chúng tôi!";
    }
  }, [name]); 

  return (
    <div style={{ margin: "20px" }}>
      <h2>Chào mừng bạn đến với ứng dụng của chúng tôi!</h2>
      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", marginTop: "10px", width: "250px" }}
      />
    </div>
  );
};

export default PageTitle;
