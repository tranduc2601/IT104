import { useParams, Link } from "react-router-dom";
import { products } from "../../../data/Product"

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Sản phẩm không tồn tại.</h2>;
  }

  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <h3>{product.name}</h3>
      <p>Giá: {product.price.toLocaleString()} VND</p>
      <p>{product.description} Đây là phiên bản mới nhất với nhiều tính năng nổi bật.</p>
      <Link to="/products">Quay lại danh sách sản phẩm</Link>
    </div>
  );
};

export default ProductDetail;
