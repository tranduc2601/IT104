import { useState } from "react";

const UserProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ margin: "20px", alignItems: "center", display: "flex", flexDirection: "column" }}>
      <h2>Thông tin người dùng</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nhập tên"
          value={formData.name}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Nhập email"
          value={formData.email}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer", background: "#0ce357ff", color: "#fff", border: "none", borderRadius: "4px" }}>
          Gửi
        </button>
      </form>

      {submitted && (
        <div style={{ marginTop: "15px", padding: "10px", background: "#e8f5e9" }}>
          <p><strong>Tên:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
