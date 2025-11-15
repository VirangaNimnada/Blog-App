import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div 
      className="p-4 mb-4 rounded" 
      style={{ backgroundColor: "#1c1c1c", border: "1px solid #444" }}
    >
      <h3>{post.title}</h3>

      <p style={{ color: "#ccc" }}>
        {post.body.substring(0, 100)}...
      </p>

      <Link to={`/post/${post.id}`} className="text-decoration-none">
        Read More
      </Link>

      <span 
        className="float-end"
        style={{
          border: "1px solid #ccc",
          padding: "5px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        ✏️
      </span>
    </div>
  );
}
