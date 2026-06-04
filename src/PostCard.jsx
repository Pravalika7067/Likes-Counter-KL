import { useState } from "react";

function PostCard({ title, content }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{content}</p>

      <p>👍 Likes: {likes}</p>
      <p>👎 Dislikes: {dislikes}</p>

      <button onClick={() => setLikes(likes + 1)}>
        Like
      </button>

      <button onClick={() => setDislikes(dislikes + 1)}>
        Dislike
      </button>
    </div>
  );
}

export default PostCard;