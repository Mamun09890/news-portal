import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewsCreate() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title cannot be empty.");
      return;
    }

    if (body.length < 20) {
      alert("News body must be at least 20 characters.");
      return;
    }

    const newNews = {
      title,
      body,
      author_id: loggedUser.id,
      comments: []
    };

    await fetch("http://localhost:3000/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNews)
    });

    navigate("/news");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create News</h2>

      <form onSubmit={handleSubmit}>
        <label>Title:</label><br />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /><br /><br />

        <label>Body:</label><br />
        <textarea
          rows="5"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea><br /><br />

        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default NewsCreate;
