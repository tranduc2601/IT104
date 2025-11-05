import React, { Component } from "react";

interface PersonalInfoState {
  id: number;
  name: string;
  birthday: string;
  address: string;
}

class Exercises02 extends Component<Record<string, never>, PersonalInfoState> {
  state: PersonalInfoState = {
    id: 1,
    name: "Trần Minh Đức",
    birthday: "26/01/2006",
    address: "Long Thành, Đồng Nai",
  };

  render() {
    const { id, name, birthday, address } = this.state;

    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <div style={{ border: "1px solid black", width: "300px", padding: "10px", justifyContent: "center", backgroundColor: "#f0f0f0", color: "black" }}>
          <h3>Thông tin cá nhân</h3>
          <p><strong>id:</strong> {id}</p>
          <p><strong>Tên:</strong> {name}</p>
          <p><strong>Ngày sinh:</strong> {birthday}</p>
          <p><strong>Địa chỉ:</strong> {address}</p>
        </div>
      </div>
    );
  }
}

export default Exercises02;
