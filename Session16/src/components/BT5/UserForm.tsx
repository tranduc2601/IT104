import { Component} from "react";
import type {ChangeEvent, FormEvent } from "react";
import "./UserForm.css";

interface UserFormState {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
}

class UserForm extends Component<Record<string,never  >, UserFormState> {
  constructor(props: Record<string,never >) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value, submitted: false } as Pick<UserFormState, keyof UserFormState>);
  };

  validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    if (!this.validateEmail(email)) {
      this.setState({ error: "Email không hợp lệ", submitted: false });
      return;
    }

    if (parseInt(age) < 0 || age === "") {
      this.setState({ error: "Tuổi không được âm", submitted: false });
      return;
    }

    this.setState({ error: "", submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    });
  };

  render() {
    const { name, email, age, error, submitted } = this.state;

    return (
      <div className="form-container">
        <h2>📋 Nhập thông tin người dùng</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Họ tên"
            value={name}
            onChange={this.handleChange}
          />
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
          />
          <input
            type="number"
            name="age"
            placeholder="Tuổi"
            value={age}
            onChange={this.handleChange}
          />
          <div className="btn-group">
            <button type="submit">Gửi</button>
            <button type="button" onClick={this.handleReset}>
              Xóa tất cả
            </button>
          </div>
        </form>

        {error && <p className="error">⚠ {error}</p>}

        {submitted && (
          <div className="result">
            <h3>✅Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}

export default UserForm;
