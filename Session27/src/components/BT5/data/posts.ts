export interface IPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
}

export const posts: IPost[] = [
  {
    id: 1,
    title: "Bắt đầu với React",
    excerpt: "Giới thiệu về React và cách khởi tạo dự án...",
    content: "React là thư viện JavaScript phổ biến để xây dựng giao diện người dùng. Nó hỗ trợ component tái sử dụng, Virtual DOM, và hệ sinh thái phong phú..."
  },
  {
    id: 2,
    title: "Sử dụng TailwindCSS",
    excerpt: "Tailwind giúp tạo UI cơ bản nhanh và tiện lợi...",
    content: "Tailwind là framework CSS tiện dụng, cung cấp các utility classes. Người dùng có thể tạo bố cục, style mà không cần viết CSS thủ công..."
  },
  {
    id: 3,
    title: "Giới thiệu về React Router",
    excerpt: "Điều hướng trong React với React Router DOM...",
    content: "React Router DOM hỗ trợ định tuyến động, nested routes, protected routes... giúp tạo trải nghiệm mượt mà cho SPA (Single Page Application)."
  },
  {
    id: 4,
    title: "Quản lý state với Redux",
    excerpt: "Redux giúp quản lý state tập trung...",
    content: "Redux cung cấp một store duy nhất cho toàn ứng dụng, cho phép quản lý state rõ ràng và dễ debug. Middleware như thunk hỗ trợ async actions..."
  },
  {
    id: 5,
    title: "Hooks trong React",
    excerpt: "useState, useEffect và các hook phổ biến...",
    content: "Hooks trong React thay đổi cách viết component, cho phép dùng state và lifecycle trong function component. Ví dụ useState quản lý state, useEffect xử lý side effects..."
  }
];
