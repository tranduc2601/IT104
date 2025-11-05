import { useEffect, useState } from "react";

const KeyTracker = () => {
  const [key, setKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKey(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    // cleanup khi component unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="key-box">
      <h3>⌨️ Phím bạn vừa nhấn:</h3>
      {key ? <div className="key-display">[{key.toUpperCase()}]</div> : <p>Chưa nhấn phím nào</p>}
    </div>
  );
};

export default KeyTracker;
