import React, { Component } from "react";

interface State {
  fullName: string;
}

class Exercises01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      fullName: "Trần Minh Đức", 
    };
  }
  render() {
    return (
      <div>
        <h2>Họ và tên: {this.state.fullName}</h2>
      </div>
    );
  }
}

export default Exercises01;
