import { Spin, Space } from 'antd';
import 'antd/dist/reset.css';

const BT = () => {
  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: 'center' }}>
      <Space size="large">
        <Spin size="large" />
        <Spin />
        <Spin size="small" />
      </Space>
    </div>
  );
};

export default BT;
