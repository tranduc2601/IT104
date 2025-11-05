import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Student = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (name.trim() !== "") {
      navigate(`/student?studentName=${name}`);
    }
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Tìm kiếm sinh viên</h2>
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Tìm kiếm</button>
    </div>
  );
};

export default Student;
