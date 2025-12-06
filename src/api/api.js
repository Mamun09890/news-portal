const API_URL = "http://localhost:3000";

export async function getUsers() {
  const res = await fetch(`${API_URL}/users`);
  return res.json();
}

export async function getNews() {
  const res = await fetch(`${API_URL}/news`);
  return res.json();
}

export async function getNewsById(id) {
  const res = await fetch(`${API_URL}/news/${id}`);
  return res.json();
}

export async function createNews(data) {
  const res = await fetch(`${API_URL}/news`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateNews(id, data) {
  const res = await fetch(`${API_URL}/news/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteNews(id) {
  return fetch(`${API_URL}/news/${id}`, {
    method: "DELETE",
  });
}
