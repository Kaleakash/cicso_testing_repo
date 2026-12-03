import { useEffect, useState } from "react";
import axios from "axios";
import "./UserComponent.css";

function UserComponent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await axios.get("https://dummyjson.com/users", {
          signal: controller.signal,
          timeout: 10000,
        });
        if (!Array.isArray(response.data.users)) {
          throw new Error("Invalid users response");
        }
        if (!controller.signal.aborted) {
          setUsers(response.data.users);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load users. Please try refreshing the page.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  return (
    <section className="user-section" aria-labelledby="users-heading">
      <h2 id="users-heading">Users</h2>
      {loading ? (
        <p role="status">Loading users...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul className="user-list">
          {users.map((user) => (
            <li className="user-card" key={user.id}>
              <h3>{user.firstName} {user.lastName}</h3>
              <p>Email: {user.email}</p>
              <p>Phone: {user.phone}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UserComponent;
