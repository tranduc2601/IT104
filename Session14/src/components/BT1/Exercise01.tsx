import { Component } from "react";

interface State {
  userName: string;
}

class Exercise01 extends Component<Record<string, never>, State> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      userName: "Trần Minh Đức",
    };
  }

  render() {
    return (
      <div>
        <p>Họ và tên: {this.state.userName}</p>
      </div>
    );
  }
}

export default Exercise01;
