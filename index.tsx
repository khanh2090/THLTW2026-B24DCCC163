const getStockStatus = (quantity: number) => {
  if (quantity === 0) return { text: 'Hết hàng', color: 'red' };
  if (quantity <= 10) return { text: 'Sắp hết', color: 'orange' };
  return { text: 'Còn hàng', color: 'green' };
};
const columns = [
  { title: 'STT', render: (_: any, __: any, index: number) => index + 1 },
  { title: 'Tên sản phẩm', dataIndex: 'name', sorter: (a,b)=>a.name.localeCompare(b.name) },
  { title: 'Danh mục', dataIndex: 'category' },
  { title: 'Giá', dataIndex: 'price', sorter: (a,b)=>a.price-b.price },
  { title: 'Tồn kho', dataIndex: 'quantity', sorter: (a,b)=>a.quantity-b.quantity },
  {
    title: 'Trạng thái',
    render: (_: any, record: any) => {
      const status = getStockStatus(record.quantity);
      return <Tag color={status.color}>{status.text}</Tag>;
    },
  },
  { title: 'Thao tác', render: () => <a>Sửa</a> },
];
<Table
  rowKey="id"
  columns={columns}
  dataSource={filteredProducts}
  pagination={{ pageSize: 5 }}
/>
