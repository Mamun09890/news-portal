import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const navigate = useNavigate();

  // Load users from JSON-Server
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const handleLogin = () => {
    if (!selectedUser) {
      alert("Please select a user.");
      return;
    }

    const userObj = users.find(u => u.id == selectedUser);

    localStorage.setItem("loggedUser", JSON.stringify(userObj));

    navigate("/news"); // redirect
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <label>Select User:</label>
      <br />

      <select
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
      >
        <option value="">-- Select --</option>

        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
