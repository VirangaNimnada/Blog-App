import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import { getStoredPosts } from "../storage";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function loadData() {
      // Load API posts (first 5)
      const apiPosts = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
        .then(res => res.json());

      // Load local posts
      const localPosts = getStoredPosts();

      // Merge both
      setPosts([...localPosts, ...apiPosts]);
    }

    loadData();
  }, []);

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post}/>
      ))}
    </div>
  );
}
