import { Card, Row, Col, Statistic, Progress } from 'antd';
import { useModel } from 'umi';

const Dashboard = () => {
  const { products } = useModel('product');
  const { orders } = useModel('order');

  // Tổng số sản phẩm
  const totalProducts = products.length;

  // Tổng giá trị tồn kho
  const totalStockValue = products.reduce(
    (sum: number, p: any) => sum + p.price * p.quantity,
    0
  );

  // Tổng số đơn hàng
  const totalOrders = orders.length;

  // Doanh thu (chỉ đơn hoàn thành)
  const revenue = orders
    .filter((o: any) => o.status === 'Hoàn thành')
    .reduce((sum: number, o: any) => sum + o.totalAmount, 0);

  // Thống kê đơn hàng theo trạng thái
  const statusCount = {
    'Chờ xử lý': orders.filter((o: any) => o.status === 'Chờ xử lý').length,
    'Đang giao': orders.filter((o: any) => o.status === 'Đang giao').length,
    'Hoàn thành': orders.filter((o: any) => o.status === 'Hoàn thành').length,
    'Đã hủy': orders.filter((o: any) => o.status === 'Đã hủy').length,
  };

  return (
    <>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng sản phẩm" value={totalProducts} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Giá trị tồn kho"
              value={totalStockValue}
              formatter={(v) => `${Number(v).toLocaleString()} ₫`}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Tổng đơn hàng" value={totalOrders} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Doanh thu"
              value={revenue}
              formatter={(v) => `${Number(v).toLocaleString()} ₫`}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="Trạng thái đơn hàng">
            <p>Chờ xử lý</p>
            <Progress
              percent={(statusCount['Chờ xử lý'] / totalOrders) * 100 || 0}
            />

            <p>Đang giao</p>
            <Progress
              percent={(statusCount['Đang giao'] / totalOrders) * 100 || 0}
              status="active"
            />

            <p>Hoàn thành</p>
            <Progress
              percent={(statusCount['Hoàn thành'] / totalOrders) * 100 || 0}
              status="success"
            />

            <p>Đã hủy</p>
            <Progress
              percent={(statusCount['Đã hủy'] / totalOrders) * 100 || 0}
              status="exception"
            />
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Dashboard;
