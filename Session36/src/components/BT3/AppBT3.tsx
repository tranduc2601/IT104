import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

const AppBT3 = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AppBT3;
