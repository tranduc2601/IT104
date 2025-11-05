import { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "./EmailForm.css";

type StateType = {
  email: string;
};

class EmailForm extends Component<Record<string, never>, StateType> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      email: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log({ email: this.state.email });
  };

  render() {
    return (
      <div className="form-container">
        <h2>Form</h2>
        <form onSubmit={this.handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            value={this.state.email}
            onChange={this.handleChange}
            placeholder="Nhập email..."
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}

export default EmailForm;
