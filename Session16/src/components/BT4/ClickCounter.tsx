import { Component } from "react";

interface ClickCounterState {
  count: number;
}

class ClickCounter extends Component<Record<string, unknown>, ClickCounterState> {
  constructor(props: Record<string, unknown>) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Số lần click: {this.state.count}</h2>
        <button onClick={this.handleClick} style={{ padding: "10px 20px", fontSize: "16px" }}>
          Click me
        </button>
      </div>
    );
  }
}

export default ClickCounter;
