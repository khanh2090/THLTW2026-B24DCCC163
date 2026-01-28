const handleStatusChange = (order: any, newStatus: string) => {
  if (newStatus === 'Hoàn thành') {
    order.products.forEach((p: any) =>
      updateStock(p.productId, -p.quantity)
    );
  }

  if (order.status === 'Hoàn thành' && newStatus === 'Đã hủy') {
    order.products.forEach((p: any) =>
      updateStock(p.productId, p.quantity)
    );
  }

  updateOrderStatus(order.id, newStatus);
};
