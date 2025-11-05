import { Component } from "react";

type StateType = {
  message: string;
};

class Lesson extends Component<Record<string, never>, StateType> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      message: "Học code để đi làm",
    };
  }

  shouldComponentUpdate() {
    console.log("shouldComponentUpdate gọi → chặn render lại!");
    return false; 
  }

  changeMessage = () => {
    this.setState({
      message: "Học code sẽ thành công. Cố lên!!!",
    });
    console.log("State đã thay đổi:", this.state.message);
  };

  render() {
    return (
      <div>
        <p>Thông điệp: {this.state.message}</p>
        <button onClick={this.changeMessage}>Cập nhật thông điệp</button>
      </div>
    );
  }
}

export default Lesson;
