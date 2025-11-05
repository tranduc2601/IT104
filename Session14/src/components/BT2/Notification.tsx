import  { Component } from "react";

class Notification extends Component {
  componentDidMount() {
    console.log("Component đã được mount!");
  }

  render() {
    return (
      <div>
        <p>Mở console để xem thông báo.</p>
      </div>
    );
  }
}

export default Notification;
