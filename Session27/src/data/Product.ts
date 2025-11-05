export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

export const products: Product[] = [
  { id: 1, name: "Laptop Dell XPS 13", price: 35000000, description: "Laptop cao cấp với thiết kế mỏng nhẹ." },
  { id: 2, name: "iPhone 14 Pro", price: 30000000, description: "Điện thoại thông minh với nhiều tính năng hiện đại." },
  { id: 3, name: "Samsung Galaxy S22", price: 25000000, description: "Điện thoại Android mạnh mẽ với camera sắc nét." },
  { id: 4, name: "Tai nghe Sony WH-1000XM4", price: 7000000, description: "Tai nghe chống ồn tốt nhất trên thị trường." },
  { id: 5, name: "Apple Watch Series 8", price: 12000000, description: "Đồng hồ thông minh với nhiều tính năng theo dõi sức khỏe." },
];
