import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";

const AppBT2 = () => {
  return (
    <div>
      <header style={{ background: "dodgerblue", padding: "10px", color: "white" }}>
        <h1>Trang Chi Tiết Sản Phẩm</h1>
        <nav>
          <Link to="/products" style={{ color: "white", marginRight: "10px" }}>
            Danh sách sản phẩm
          </Link>
        </nav>
      </header>

      <main style={{ padding: "20px" }}>
        <Routes>
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppBT2;
