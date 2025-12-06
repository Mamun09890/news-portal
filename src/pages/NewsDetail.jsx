import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/news/${id}`)
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, [id]);

  if (!news) return <p>Loading...</p>;

  // DELETE handler
  const handleDelete = async () => {
    if (window.confirm("Delete this news?")) {
      await fetch(`http://localhost:3000/news/${id}`, {
        method: "DELETE",
      });

      alert("News deleted!");
      navigate("/news");
    }
  };

  return (
    <div>
      <h2>{news.title}</h2>
      <p>{news.body}</p>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default NewsDetail;
