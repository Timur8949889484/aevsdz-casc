import { useState, useEffect } from "react";
import "./App.css";
import PostCard from "./components/PostCard";

function PostApp() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/posts");
        const data = await response.json();
        const modifiedPosts = data.posts.map((post, index, array) => ({
          ...post,
          status: index < array.length / 2,
        }));
        setPosts(modifiedPosts);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Ошибка при загрузке данных");
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  if (loading) return <div className="center">🌀 Загрузка постов...</div>;
  if (error) return <div className="center">{error}</div>;

  return (
    <div className="container">
      <h1>Список постов ({posts.length})</h1>
      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default PostApp;
