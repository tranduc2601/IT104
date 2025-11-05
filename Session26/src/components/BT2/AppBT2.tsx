import { Routes, Route } from "react-router-dom";
import Student from "./pages/Student";

const AppBT2 = () => {
  return (
    <Routes>
      <Route path="/student/:name" element={<Student />} />
    </Routes>
  );
};

export default AppBT2;
