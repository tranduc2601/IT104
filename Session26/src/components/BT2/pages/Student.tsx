import { useParams } from "react-router-dom";

const Student = () => {
  const { name } = useParams<{ name: string }>();

  return (
    <div style={{ margin: "40px" }}>
      <h2>Thông tin sinh viên</h2>
      <p>name = {name}</p>
    </div>
  );
};

export default Student;
