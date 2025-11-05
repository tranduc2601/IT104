import { Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";

const AppBT1 = () => {
  return (
    <Routes>
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  );
};

export default AppBT1;
