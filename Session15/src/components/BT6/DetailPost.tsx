import React from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

const DetailPost: React.FC<{ post: Post }> = ({ post }) => {
  return (
    <div className="detail-post">
      <p><strong>Id:</strong> {post.id}</p>
      <p><strong>Title:</strong> {post.title}</p>
      <p><strong>Content:</strong> {post.content}</p>
      <p><strong>Author:</strong> {post.author}</p>
    </div>
  );
};

export default DetailPost;
