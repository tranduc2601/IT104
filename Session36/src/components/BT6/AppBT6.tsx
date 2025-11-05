import { NavLink, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Detail from "./pages/Detail";

const AppBT6 = () => {
  return (
    <div>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            padding: "5px 10px",
            textDecoration: "none",
            backgroundColor: isActive ? "red" : "transparent",
            color: isActive ? "white" : "black",
            borderRadius: "5px"
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/product"
          style={({ isActive }) => ({
            padding: "5px 10px",
            textDecoration: "none",
            backgroundColor: isActive ? "red" : "transparent",
            color: isActive ? "white" : "black",
            borderRadius: "5px"
          })}
        >
          Product
        </NavLink>

        <NavLink
          to="/detail"
          style={({ isActive }) => ({
            padding: "5px 10px",
            textDecoration: "none",
            backgroundColor: isActive ? "red" : "transparent",
            color: isActive ? "white" : "black",
            borderRadius: "5px"
          })}
        >
          Detail
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
    </div>
  );
};

export default AppBT6;
