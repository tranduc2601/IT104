import { Routes, Route } from "react-router-dom";
import CustomLink from "./CustomLink";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";

const AppBT7 = () => {
  return (
    <div>
      <CustomLink />

      <Routes>
        <Route path="/home-page" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default AppBT7;
