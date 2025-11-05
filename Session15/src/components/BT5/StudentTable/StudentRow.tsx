import React from "react";
import type { Student } from "../../../types/student";

interface StudentRowProps {
  student: Student;
  index: number;
}

const StudentRow: React.FC<StudentRowProps> = ({ student, index }) => {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.birthday}</td>
      <td>{student.email}</td>
      <td>
        <span
          className={student.status === "active" ? "status-active" : "status-inactive"}
        >
          {student.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động"}
        </span>
      </td>
      <td>
        {student.role.map((r, i) => (
          <button key={i} className="action-btn">
            {r}
          </button>
        ))}
      </td>
    </tr>
  );
};

export default StudentRow;
