import React, { Component } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface Props {
  post: Post;
}

class DetailPost extends Component<Props> {
  render() {
    const { id, title, content, author } = this.props.post;
    return (
      <div style={{ borderBottom: "1px solid black", padding: "10px", margin: "10px 0" }}>
        <p><b>Id:</b> {id}</p>
        <p><b>Title:</b> {title}</p>
        <p><b>Content:</b> {content}</p>
        <p><b>Author:</b> {author}</p>
      </div>
    );
  }
}

export default DetailPost;
