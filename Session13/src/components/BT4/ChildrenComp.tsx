import React, { Component } from "react";

interface ChildrenProps {
  name: string;
}

class ChildrenComp extends Component<ChildrenProps> {
  render() {
    return (
      <div>
        <p>Họ và tên bên component con: {this.props.name}</p>
      </div>
    );
  }
}

export default ChildrenComp;
