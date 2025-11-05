import React from "react";

const Menu: React.FC = () => {
  return (
    <aside
      style={{
        backgroundColor: "#1e3a8a",
        color: "white",
        width: "150px",
        minHeight: "calc(100vh - 100px)", // trừ Header + Footer
        padding: "10px",
      }}
    >
      Menu
    </aside>
  );
};

export default Menu;
