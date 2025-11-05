import React from "react";

// Định nghĩa kiểu dữ liệu cho user
interface User {
  firstName: string;
  lastName: string;
}

// Hàm formatName nhận user và trả về chuỗi họ tên đầy đủ
function formatName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

// Component chính
const FormatName: React.FC = () => {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>Họ và tên: {formatName(user)}</h3>
    </div>
  );
};

export default FormatName;
