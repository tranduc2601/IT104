import React, { useState } from "react";
import type { Student } from "../../../types/student";
import "./StudentForm.css";

interface StudentFormProps {
  onAddStudent: (student: Student) => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onAddStudent }) => {
  const [formData, setFormData] = useState<Student>({
    id: "",
    name: "",
    birthday: "",
    email: "",
    status: "active",
    role: ["Xem"],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
  setFormData((prev: Student) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.name) {
      alert("Vui lòng nhập đầy đủ Mã SV và Tên SV!");
      return;
    }
    onAddStudent(formData);
    setFormData({
      id: "",
      name: "",
      birthday: "",
      email: "",
      status: "active",
      role: ["Xem"],
    });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h3>Thêm mới sinh viên</h3>
      <input
        type="text"
        name="id"
        placeholder="Mã sinh viên"
        value={formData.id}
        onChange={handleChange}
      />
      <input
        type="text"
        name="name"
        placeholder="Tên sinh viên"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        type="date"
        name="birthday"
        value={formData.birthday}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="active">Đang hoạt động</option>
        <option value="inactive">Ngừng hoạt động</option>
      </select>
      <button type="submit">Thêm sinh viên</button>
    </form>
  );
};

export default StudentForm;
