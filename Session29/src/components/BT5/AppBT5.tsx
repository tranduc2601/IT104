import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";

const AppBT5 = () => {
  return (
    <Routes>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppBT5;
