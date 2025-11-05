import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div style={{ margin: "40px" }}>
      <h2>Chi tiết sản phẩm</h2>
      <p>ID sản phẩm: {id}</p>
    </div>
  );
};

export default ProductDetail;
