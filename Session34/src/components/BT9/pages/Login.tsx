import { useState } from "react";
import { Link } from "react-router-dom";

type User = {
  email: string;
  password: string;
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      setError("Email hoặc mật khẩu không đúng");
      return;
    }

    alert("Đăng nhập thành công!");
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login account</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Login</button>
      <p>
        Don’t have an account? <Link to="/register">Register here</Link>
      </p>
    </form>
  );
};

export default Login;
