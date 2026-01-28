import { Modal, Form, Input, Select, InputNumber, Button } from 'antd';
import { useState, useMemo } from 'react';
import { useModel } from 'umi';

const { Option } = Select;

const OrderForm = ({ open, onCancel }: any) => {
  const [form] = Form.useForm();
  const { products } = useModel('product');
  const { addOrder } = useModel('order');

  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);

  // Tính tổng tiền
  const totalAmount = useMemo(() => {
    return selectedProducts.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [selectedProducts]);

  // Khi submit form
  const handleSubmit = (values: any) => {
    const newOrder = {
      id: `DH${Date.now()}`,
      customerName: values.customerName,
      phone: values.phone,
      address: values.address,
      products: selectedProducts,
      totalAmount,
      status: 'Chờ xử lý',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    addOrder(newOrder);
    form.resetFields();
    setSelectedProducts([]);
    onCancel();
  };

  return (
    <Modal open={open} onCancel={onCancel} footer={null} title="Tạo đơn hàng">
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Số điện thoại"
          rules={[
            { required: true },
            { pattern: /^[0-9]{10,11}$/, message: 'SĐT không hợp lệ' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Sản phẩm">
          <Select
            mode="multiple"
            onChange={(ids) => {
              const list = ids.map((id: number) => {
                const p = products.find((x: any) => x.id === id);
                return {
                  productId: p.id,
                  productName: p.name,
                  price: p.price,
                  quantity: 1,
                };
              });
              setSelectedProducts(list);
            }}
          >
            {products.map((p: any) => (
              <Option key={p.id} value={p.id}>
                {p.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        {selectedProducts.map((item, index) => (
          <InputNumber
            key={item.productId}
            min={1}
            max={products.find((p: any) => p.id === item.productId)?.quantity}
            value={item.quantity}
            onChange={(value) => {
              const newList = [...selectedProducts];
              newList[index].quantity = value;
              setSelectedProducts(newList);
            }}
          />
        ))}

        <p><b>Tổng tiền:</b> {totalAmount.toLocaleString()} VND</p>

        <Button type="primary" htmlType="submit" block>
          Tạo đơn hàng
        </Button>
      </Form>
    </Modal>
  );
};

export default OrderForm;
