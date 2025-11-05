import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

const AppBT1 = () => {
  return (
    <div>
      <nav style={{ padding: "10px", background: "#007bff", color: "#fff", justifyContent:"space-between" ,display: "flex" }}>
        <Link to="/" style={{ margin: "0 15px", color: "#fff" }}>Home</Link>
        <Link to="/about" style={{ margin: "0 15px", color: "#fff" }}>About</Link>
        <Link to="/contact" style={{ margin: "0 15px", color: "#fff" }}>Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default AppBT1;
