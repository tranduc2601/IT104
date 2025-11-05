import { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";
import '../../index.css';
import './ProductForm.css';
type Product = {
  productCode: string;
  productName: string;
  price: number;
  quantity: number;
};

type StateType = {
  product: Product;
};

class ProductForm extends Component<Record<string, never>, StateType> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      product: {
        productCode: "",
        productName: "",
        price: 0,
        quantity: 0,
      },
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      product: {
        ...prevState.product,
        [name]: name === "price" || name === "quantity" ? Number(value) : value,
      },
    }));
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Product submitted:", this.state.product);
  };

  render() {
    const { productCode, productName, price, quantity } = this.state.product;
    return (
      <div>
        <form className="product-form" onSubmit={this.handleSubmit}>
          <div className="product-form-title">Thêm mới sản phẩm</div>
          <div>
            <label>Mã sản phẩm</label>
            <input
              type="text"
              name="productCode"
              value={productCode}
              onChange={this.handleChange}
              required
              placeholder="SP001"
            />
          </div>
          <div>
            <label>Tên sản phẩm</label>
            <input
              type="text"
              name="productName"
              value={productName}
              onChange={this.handleChange}
              required
              placeholder="Cam da xanh"
            />
          </div>
          <div>
            <label>Giá</label>
            <input
              type=""
              name="price"
              value={price}
              onChange={this.handleChange}
              required
              placeholder="20000"
            />
          </div>
          <div>
            <label>Số lượng</label>
            <select
              name="quantity"
              value={quantity}
              onChange={this.handleChange}
              required
            >
              <option value="">Chọn số lượng</option>
              {[...Array(20)].map((_, i) => (
                <option key={i+1} value={i+1}>{i+1}</option>
              ))}
            </select>
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}

export default ProductForm;
