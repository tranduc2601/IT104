import { useState } from "react";
import { useNavigate } from "react-router-dom";

type User = {
  email: string;
  password: string;
  role: string;
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const mockUser: User = {
    email: "admin@gmail.com",
    password: "123",
    role: "Admin",
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === mockUser.email && password === mockUser.password && role === mockUser.role) {
      localStorage.setItem("isAuth", "true");
      navigate("/account");
    } else {
      setError("Thông tin đăng nhập không đúng!");
    }
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Đăng nhập</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <div>
          <input
            type="email"
            placeholder="Nhập email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">-- Chọn quyền --</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
        </div>
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
};

export default Login;
