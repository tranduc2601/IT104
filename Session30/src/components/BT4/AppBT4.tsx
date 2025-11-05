import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";

const AppBT4 = () => {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default AppBT4;
