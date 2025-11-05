import React from "react";
import type { Student } from "../../../types/student";
import StudentRow from "./StudentRow";
import "./StudentTable.css";

interface StudentTableProps {
  students: Student[];
}

const StudentTable: React.FC<StudentTableProps> = ({ students }) => {
  return (
    <div className="student-table-container">
      <h3>Danh sách sinh viên</h3>
      <table className="student-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <StudentRow key={s.id} student={s} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
