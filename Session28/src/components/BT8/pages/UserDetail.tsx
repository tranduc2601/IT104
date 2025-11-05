import { useParams } from "react-router-dom";

const users = [
  { id: 1, name: "Nguyễn Văn A", email: "nva@gmail.com", address: "Hà Nội" },
  { id: 2, name: "Nguyễn Văn B", email: "nvb@gmail.com", address: "Hà Nam" },
  { id: 3, name: "Nguyễn Văn C", email: "nvc@gmail.com", address: "Ninh Bình" },
];

const UserDetail = () => {
  const { id } = useParams(); // lấy id từ URL
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <h2>Không tìm thấy người dùng</h2>;
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", width: "300px" }}>
      <h2>Thông tin chi tiết</h2>
      <p><b>Id:</b> {user.id}</p>
      <p><b>UserName:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Address:</b> {user.address}</p>
    </div>
  );
};

export default UserDetail;
