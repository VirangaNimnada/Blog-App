// Load posts from LocalStorage
export function getStoredPosts() {
  const saved = localStorage.getItem("my_posts");
  return saved ? JSON.parse(saved) : [];
}

// Save posts to LocalStorage
export function savePosts(posts) {
  localStorage.setItem("my_posts", JSON.stringify(posts));
}
