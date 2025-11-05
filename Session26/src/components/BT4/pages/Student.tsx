import { useSearchParams } from "react-router-dom";

const Student = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get("studentName");
  return (
    <div style={{ margin: "40px" }}>
      <h2>Kết quả tìm kiếm</h2>
      {name ? <p>studentName = {name}</p> : <p>Không có dữ liệu</p>}
    </div>
  );
};

export default Student;
