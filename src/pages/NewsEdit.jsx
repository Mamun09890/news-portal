import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function NewsEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    body: ""
  });

  useEffect(() => {
    fetch("http://localhost:3000/news/" + id)
      .then((res) => res.json())
      .then((data) =>
        setForm({
          title: data.title,
          body: data.body
        })
      );
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3000/news/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("News updated successfully!");
    navigate("/news");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit News</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label><br />
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            style={{ width: "300px" }}
          />
        </div>
        <br />

        <div>
          <label>Body:</label><br />
          <textarea
            name="body"
            rows="5"
            value={form.body}
            onChange={handleChange}
            style={{ width: "300px" }}
          ></textarea>
        </div>
        <br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default NewsEdit;
