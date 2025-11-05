import { Button, Space } from "antd";
import "antd/dist/reset.css";

const ButtonComponent = () => {
  return (
    <div style={{ padding: 20 }}>
      <Space>
        <Button type="primary">Lưu</Button>
        <Button>Hủy</Button>
        <Button style={{ backgroundColor: "#52c41a", color: "white" }}>
          Thành công
        </Button>
        <Button type="primary" danger>
          Cảnh báo
        </Button>
        <Button danger>Báo lỗi</Button>
        <Button style={{ backgroundColor: "#1890ff", color: "white" }}>
          Thông tin
        </Button>
        <Button
          type="link"
          style={{ textDecoration: "none" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.textDecoration = "underline")
          }
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
        >
          Đường dẫn
        </Button>
      </Space>
    </div>
  );
};

export default ButtonComponent;
