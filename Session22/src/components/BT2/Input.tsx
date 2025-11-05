import { Input, Space } from 'antd';
import 'antd/dist/reset.css';

const BT = () => {
  return (
    <div style={{ padding: 24 }}>

      <Space direction="vertical" style={{ width: '100%' }}>
        <Input size="large" placeholder="Input cỡ lớn" />
        <Input placeholder="Input cỡ trung bình" />
        <Input size="small" placeholder="Input cỡ bé" />
      </Space>
    </div>
  );
};

export default BT;
