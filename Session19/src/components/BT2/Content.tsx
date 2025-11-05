import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Content = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) return null;

  return (
    <main>
      <p>Đây là phần nội dung chính của ứng dụng.</p>
      <p>Theme hiện tại: <b>{ctx.theme.toUpperCase()}</b></p>
    </main>
  );
};

export default Content;
