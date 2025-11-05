import { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";

type StateType = {
  gender: string;
};

class GenderForm extends Component<Record<string, never>, StateType> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      gender: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Giới tính đã chọn:", this.state.gender);
    alert(`Giới tính bạn chọn là: ${this.state.gender || "Chưa chọn"}`);
  };

  render() {
    const { gender } = this.state;
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nam"
                checked={gender === "Nam"}
                onChange={this.handleChange}
              />
              Nam
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nữ"
                checked={gender === "Nữ"}
                onChange={this.handleChange}
              />
              Nữ
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Khác"
                checked={gender === "Khác"}
                onChange={this.handleChange}
              />
              Khác
            </label>
          </div>
          <button type="submit">Xác nhận</button>
        </form>
      </div>
    );
  }
}

export default GenderForm;
