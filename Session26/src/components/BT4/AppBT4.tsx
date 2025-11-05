import { Routes, Route } from "react-router-dom";
import Student from "./pages/Student";

const AppBT4 = () => {
  return (
    <Routes>
      <Route path="/student" element={<Student />} />
    </Routes>
  );
};

export default AppBT4;
