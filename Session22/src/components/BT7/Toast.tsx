import { Button, Space, notification } from "antd";
import type { NotificationInstance } from "antd/es/notification/interface";
import "antd/dist/reset.css";

const BT = () => {
  const [api, contextHolder]: [NotificationInstance, React.ReactElement] =
    notification.useNotification();

  const handleOpenToast = () => {
    api.warning({
      message: "Cảnh báo",
      description: "Lỗi kết nối máy chủ.",
      placement: "topRight",
    });
  };

  return (
    <div style={{ padding: 24 }}>
      {contextHolder}
      <Space>
        <Button type="primary" onClick={handleOpenToast}>
          Hiển thị Toast
        </Button>
      </Space>
    </div>
  );
};

export default BT;
