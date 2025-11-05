import { Card, Button, Space } from 'antd';
import 'antd/dist/reset.css';

const { Meta } = Card;

const BT = () => {
  const products = [
    {
      id: 1,
      name: 'MacBook Air 2018',
      desc: 'The reason I am selling the machine is because it is too much power for what I need.',
      price: '30.000.000 đ',
      image: 'https://laptop88.vn/media/news/0204_MacAir2018.png',
    },
    {
      id: 2,
      name: 'MacBook Pro 2019',
      desc: 'The reason I am selling the machine is because it is too much power for what I need.',
      price: '30.000.000 đ',
      image: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111932_sp809-mbp16touch-silver-2019.jpeg',
    },
  ];

  return (
    <div style={{ padding: 24 }}>

      <Space size="large">
        {products.map((item) => (
          <Card
            key={item.id}
            hoverable
            style={{ width: 300 }}
            cover={<img alt={item.name} src={item.image} />}
          >
            <Meta title={item.name} description={item.desc} />
            <div style={{ marginTop: 12 }}>
              <Button type="primary">Xem chi tiết</Button>
              <p style={{ marginTop: 8, fontWeight: 'bold' }}>{item.price}</p>
            </div>
          </Card>
        ))}
      </Space>
    </div>
  );
};

export default BT;
