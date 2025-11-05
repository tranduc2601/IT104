import { Alert, Space } from 'antd';
import 'antd/dist/reset.css';

const BT = () => {
  return (
    <div style={{ padding: 24 }}>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Alert message="Thêm tài khoản thành công." type="success" showIcon closable />
        <Alert message="Thêm mới tài khoản thất bại." type="error" showIcon closable />
        <Alert message="Tên không được để trống." type="warning" showIcon closable />
      </Space>
    </div>
  );
};

export default BT;
