function PostCard({ post, onDelete }) {
  return (
    <div className="card">
      <h3>{post.title}</h3>
      <p>{post.body.substring(0, 100)}...</p>

      <div className="footer">
        <span className={post.status ? "status-active" : "status-archive"}>
          Статус: {post.status ? "Активен" : "Архив"}
        </span>

        <button onClick={() => onDelete(post.id)} className="delete-btn">
          Удалить
        </button>
      </div>
    </div>
  );
}

export default PostCard;
