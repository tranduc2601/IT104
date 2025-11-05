import { Component } from "react";
import "./ThemeSwitcher.css";

interface ThemeSwitcherState {
  isDarkMode: boolean;
}

class ThemeSwitcher extends Component<Record<string, unknown>, ThemeSwitcherState> {
  constructor(props: Record<string, unknown>) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState(
      (prevState) => ({ isDarkMode: !prevState.isDarkMode }),
      () => {
        document.body.className = this.state.isDarkMode
          ? "dark-theme"
          : "light-theme";
      }
    );
  };

  componentDidMount() {
    document.body.className = "light-theme";
  }

  render() {
    const { isDarkMode } = this.state;
    return (
      <div className="theme-container">
        <h2>
          {isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}
        </h2>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}

export default ThemeSwitcher;
