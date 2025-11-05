import { Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";

const AppBT4 = () => {
  return (
    <Routes>
      <Route path="/products" element={<ProductList />} />
    </Routes>
  );
};

export default AppBT4;
