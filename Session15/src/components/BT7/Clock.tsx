import { Component } from "react";

interface ClockState {
  time: Date;
}

class Clock extends Component<Record<string, never>, ClockState> {
  private timerID?: number;
  state: ClockState = { time: new Date() };
  componentDidMount() {
    this.timerID = window.setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID !== undefined) {
      window.clearInterval(this.timerID);
    }
  }

  render() {
    const { time } = this.state;
    return (
      <div style={{ fontSize: 20, fontWeight: 600, textAlign: "center", marginTop: 20 }}>
        Thời gian hiện tại: {time.toLocaleTimeString()}
      </div>
    );
  }
}

export default Clock;
