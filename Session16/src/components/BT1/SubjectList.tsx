import React from "react";
import "./SubjectList.css";

const SubjectList: React.FC = () => {
  // mảng môn học
  const subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

  return (
    <div className="subject-container">
      <h2 className="subject-title">📚Danh sách môn học</h2>
      <ul className="subject-list">
        {subjects.map((subj, index) => (
          <li key={index} className="subject-item">
            {subj}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SubjectList;
