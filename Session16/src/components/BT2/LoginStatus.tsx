import { Component } from "react";
import "./LoginStatus.css";

interface LoginStatusState {
  isLoggedIn: boolean;
}

class LoginStatus extends Component<Record<string , unknown>, LoginStatusState> {
  constructor(props: Record<string , unknown>) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }

  handleToggle = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
  };

  render() {
    return (
      <div className="login-container">
        {this.state.isLoggedIn ? (
          <>
            <p className="login-message success">✅ Xin chào, User!</p>
            <button className="login-button" onClick={this.handleToggle}>
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <p className="login-message warning">
              🔒 Vui lòng đăng nhập để tiếp tục.
            </p>
            <button className="login-button" onClick={this.handleToggle}>
              Đăng nhập
            </button>
          </>
        )}
      </div>
    );
  }
}

export default LoginStatus;
