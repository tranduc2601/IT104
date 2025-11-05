import { Link } from "react-router-dom";
import { posts } from "../data/posts";

const Posts = () => {
  return (
    <div>
      <h2>Danh sách bài viết</h2>
      {posts.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
          <h3>
            <Link to={`/blog/posts/${p.id}`}>{p.title}</Link>
          </h3>
          <p>{p.excerpt}</p>
        </div>
      ))}
    </div>
  );
};

export default Posts;
