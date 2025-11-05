import { useEffect } from "react";

const Welcome = () => {
  useEffect(() => {
    console.log("Component đã được render lần đầu");
  }, []); 

  return (
    <div style={{ margin: "20px" }}>
      <h2 style={{ border: "1px solid black", padding: "10px" }}>
        Chào mừng bạn đến với ứng dụng của chúng tôi!
      </h2>
    </div>
  );
};

export default Welcome;
