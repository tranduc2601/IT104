import { Routes, Route } from "react-router-dom";
import Student from "./pages/Student";

const AppBT3 = () => {
  return (
    <Routes>
      <Route path="/student" element={<Student />} />
    </Routes>
  );
};

export default AppBT3;
