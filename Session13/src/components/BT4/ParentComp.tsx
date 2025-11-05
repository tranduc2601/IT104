import React, { Component } from "react";
import Children_Comp from "./ChildrenComp";

interface State {
  name: string;
}

class Parent_Comp extends Component<Record<string, never>, State> {
  state: State = {
    name: "Trần Minh Đức",
  };

  render() {
    return (
      <div>
        <p>Họ và tên bên component cha: {this.state.name}</p>
        {/* Truyền state.name xuống con qua props */}
        <Children_Comp name={this.state.name} />
      </div>
    );
  }
}

export default Parent_Comp;
