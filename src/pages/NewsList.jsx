import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function NewsList() {
  const [newsList, setNewsList] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/news")
      .then((res) => res.json())
      .then((data) => setNewsList(data));
  }, []);

  // DELETE handler
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this news?")) {
      await fetch(`http://localhost:3000/news/${id}`, {
        method: "DELETE",
      });

      alert("News deleted successfully!");

      // update list
      setNewsList(newsList.filter((item) => item.id !== id));
    }
  };

  return (
    <div>
      <h2>News List</h2>

      <Link to="/news/create">Create News</Link>

      <ul>
        {newsList.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong>

            {"  "}
            <Link to={`/news/${item.id}`}>View</Link>

            {"  "}
            <Link to={`/news/edit/${item.id}`}>Edit</Link>

            {"  "}
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NewsList;
