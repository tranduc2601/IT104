import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "./product";

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const search = searchParams.get("search") || "";
    setKeyword(search);
  }, [searchParams]);

  // Xử lý tìm kiếm
  const handleSearch = () => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  // Lọc danh sách sản phẩm theo từ khóa
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div style={{ margin: "20px" }}>
      <h2>Danh sách sản phẩm</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Nhập từ khóa tìm kiếm..."
          style={{ padding: "8px", width: "250px" }}
        />
        <button onClick={handleSearch} style={{ marginLeft: "10px", padding: "8px" }}>
          Search
        </button>
      </div>

      {filteredProducts.length > 0 ? (
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                width: "220px",
                borderRadius: "8px",
              }}
            >
              <h3>{p.name}</h3>
              <p>Giá: {p.price.toLocaleString()} VND</p>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>Không tìm thấy sản phẩm nào.</p>
      )}
    </div>
  );
};

export default ProductList;
