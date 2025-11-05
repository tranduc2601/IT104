import { Link } from "react-router-dom";

const CustomLink = () => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <Link
        to="/home-page"
        style={{
          padding: "10px 20px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          textDecoration: "none",
          color: "black",
        }}
      >
        Go to Home
      </Link>
    </div>
  );
};

export default CustomLink;
