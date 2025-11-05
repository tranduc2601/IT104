import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div style={{ margin: "40px" }}>
      <h2>Trang Login</h2>
      <p>Bạn chưa đăng nhập, vui lòng login trước.</p>
      <Link to="/account">Thử vào Account</Link>
    </div>
  );
};

export default Login;
