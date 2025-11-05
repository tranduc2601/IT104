import React, { Component } from "react";
import Children_Comp from "./ChildrenComp";

interface Product {
  id: number;
  name: string;
  price: string;
  quantity: number;
}

interface State {
  product: Product;
}

class ParentComp extends Component<Record<string, never>, State> {
  state: State = {
    product: {
      id: 1,
      name: "Bưởi ba roi",
      price: "12.000 đ",
      quantity: 6,
    },
  };

  render() {
    return (
      <div>
        {/* Truyền state.product xuống con */}
        <Children_Comp product={this.state.product} />
      </div>
    );
  }
}

export default ParentComp;
