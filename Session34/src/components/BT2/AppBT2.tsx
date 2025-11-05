import { Routes, Route } from "react-router-dom";
import Contact from "./pages/Contact";

const AppBT2 = () => {
  return (
    <Routes>
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default AppBT2;
  