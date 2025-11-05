import React from "react";

const UserInfo: React.FC = () => {
    const user = {
        name: "Nguyen Van A",
        gender: "Nam",
        BOD: "06/03/2024",
        email: "nva@gmail.com",
        address: "Thanh Xuan - Ha Noi"
    }

    return (
        <div style={{textAlign: "center", marginTop: "20px"}}>
            <h2>Thông tin cá nhân</h2>
            <ul style={{display: "inline-block", textAlign: "left"}}>
                <li>Họ và tên: {user.name}</li>
                <li>Giới tính: {user.gender}</li>
                <li>Ngày sinh: {user.BOD}</li>
                <li>Email: {user.email}</li>
                <li>Địa chỉ: {user.address}</li>
            </ul>
        </div>
    );
};

export default UserInfo;