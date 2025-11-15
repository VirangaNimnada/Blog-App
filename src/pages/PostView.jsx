import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <div 
      className="p-4 rounded my-4"
      style={{ backgroundColor: "#1c1c1c", border: "1px solid #444" }}
    >
      <h2>{post.title}</h2>
      
      <p style={{ color: "#ccc", lineHeight: "1.6" }}>
        {post.body}
      </p>
    </div>
  );
}
