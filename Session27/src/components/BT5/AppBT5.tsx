import { Routes, Route } from "react-router-dom";
import BlogLayout from "./pages/BlogLayout";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";

const AppBT5 = () => {
  return (
    <Routes>
      <Route path="/blog" element={<BlogLayout />}>
        <Route path="posts" element={<Posts />} />
        <Route path="posts/:id" element={<PostDetail />} />
      </Route>
    </Routes>
  );
};

export default AppBT5;
