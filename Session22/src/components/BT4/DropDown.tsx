import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import 'antd/dist/reset.css';

const BT = () => {
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: 'Cài đặt',
    },
    {
      key: '2',
      label: 'Đổi mật khẩu',
    },
    {
      key: '3',
      label: 'Đăng xuất',
    },
  ];

  return (
    <div style={{ padding: 24 }}>src/main.tsx
      <Dropdown menu={{ items }} placement="bottomLeft">
        <Button>Trần Minh Đức</Button>
      </Dropdown>
    </div>
  );
};

export default BT;
