import { useMemo } from "react";

const ShoppingCart = () => {
  const cartItems = useMemo(() => [
    { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
    { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
    { id: 3, name: "Sản phẩm C", price: 50000, quantity: 5 },
  ], []);

  // Dùng useMemo để tính tổng giá trị đơn hàng
  const total = useMemo(() => {
    console.log("Đang tính toán lại...");
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div>
      <h2>Giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - Giá: {item.price.toLocaleString()} VNĐ - SL:{" "}
            {item.quantity}
          </li>
        ))}
      </ul>
      <h3>Tổng đơn hàng: {total.toLocaleString()} VNĐ</h3>
    </div>
  );
};

export default ShoppingCart;
