import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // LocalStorage se data
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  // Logout function
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Dashboard</h1>

      <div style={styles.card}>
        <p>
          <b>Email:</b> {email}
        </p>
        <p>
          <b>Role:</b> {role}
        </p>
      </div>

      <div style={styles.buttonBox}>
        {/* ✅ ADMIN ONLY BUTTON */}
        {role === "ROLE_ADMIN" && (
          <button
            style={styles.adminBtn}
            onClick={() => navigate("/admin")}
          >
            Go to Admin Panel
          </button>
        )}

        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;

/* =========================
   SIMPLE STYLES
========================= */
const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    marginBottom: "20px",
  },
  card: {
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "6px",
    width: "300px",
    marginBottom: "20px",
  },
  buttonBox: {
    display: "flex",
    gap: "10px",
  },
  adminBtn: {
    padding: "10px 15px",
    backgroundColor: "#0d6efd",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "10px 15px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
