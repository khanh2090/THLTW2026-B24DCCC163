import { Tabs } from 'antd';
import Products from './Products';
import Orders from './Orders';
import Dashboard from './Dashboard';

export default () => {
  return (
    <Tabs
      defaultActiveKey="1"
      items={[
        { key: '1', label: 'Dashboard', children: <Dashboard /> },
        { key: '2', label: 'Sản phẩm', children: <Products /> },
        { key: '3', label: 'Đơn hàng', children: <Orders /> },
      ]}
    />
  );
};
