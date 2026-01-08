import { useEffect, useState } from "react";
import { getAllUsersApi } from "../api/api";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    // 🔒 Extra safety: agar admin nahi hai toh dashboard bhejo
    if (role !== "ROLE_ADMIN") {
      navigate("/dashboard");
      return;
    }

    // 🔥 ADMIN USERS API CALL
    getAllUsersApi()
      .then((res) => {
        console.log("ADMIN USERS RESPONSE 👉", res.data);
        setUsers(res.data);
      })
      .catch((err) => {
        console.error("ADMIN API ERROR ❌", err);
        alert("Admin access denied or token issue");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading users...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Panel</h1>

      <table
        border="1"
        cellPadding="10"
        style={{ marginTop: "20px", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No users found
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;
