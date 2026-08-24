import { useState, useEffect } from "react";
import "../styles/admin.css";
import Seo from "../components/common/Seo";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function AdminPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // Fetch all users from your Express backend
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/admin/users`)
      .then((r) => r.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load users.");
        setLoading(false);
      });
  }, []);

  const updateUser = async (id, action) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/users/${id}/${action}`, {
        method: "PATCH",
      });
      if (!res.ok) throw new Error();
      setUsers((prev) =>
        prev.map((u) =>
          u.id === id
            ? { ...u, active: action === "activate" }
            : u
        )
      );
      showToast(`User ${action}d successfully.`);
    } catch {
      showToast("Action failed. Please try again.");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showToast("User deleted.");
    } catch {
      showToast("Delete failed. Please try again.");
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Seo title="Admin Panel | Aegis Systems" description="Manage users and platform settings." />

      {toast && <div className="admin-toast">{toast}</div>}

      <section className="admin-section">
        <div className="container">

          {/* Header */}
          <div className="admin-header">
            <div>
              <h2>Admin Panel</h2>
              <p className="lead">Manage all registered users from here.</p>
            </div>
            <div className="admin-stats-row">
              <div className="admin-stat">
                <span>{users.length}</span>
                <p>Total Users</p>
              </div>
              <div className="admin-stat">
                <span>{users.filter((u) => u.active).length}</span>
                <p>Active</p>
              </div>
              <div className="admin-stat">
                <span>{users.filter((u) => !u.active).length}</span>
                <p>Inactive</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="admin-toolbar">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-search"
            />
          </div>

          {/* Table */}
          {loading ? (
            <p className="admin-loading">Loading users...</p>
          ) : error ? (
            <p className="admin-error">{error}</p>
          ) : filtered.length === 0 ? (
            <p className="admin-empty">No users found.</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Registered</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user, index) => (
                    <tr key={user.id}>
                      <td className="admin-td-muted">{index + 1}</td>
                      <td className="admin-td-name">{user.name}</td>
                      <td className="admin-td-muted">{user.email}</td>
                      <td className="admin-td-muted">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "—"}
                      </td>
                      <td>
                        <span className={`admin-badge ${user.active ? "admin-badge-active" : "admin-badge-inactive"}`}>
                          {user.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions">
                          {user.active ? (
                            <button
                              className="admin-btn admin-btn-warn"
                              onClick={() => updateUser(user.id, "deactivate")}
                            >
                              Deactivate
                            </button>
                          ) : (
                            <button
                              className="admin-btn admin-btn-success"
                              onClick={() => updateUser(user.id, "activate")}
                            >
                              Activate
                            </button>
                          )}
                          <button
                            className="admin-btn admin-btn-danger"
                            onClick={() => deleteUser(user.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default AdminPage;