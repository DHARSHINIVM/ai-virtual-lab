import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "../components/Header";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) navigate("/dashboard");
    else alert("Enter credentials");
  };

  return (
    <div style={styles.container}>
      <Header />
      <div style={styles.form}>
        <h2>Student Login</h2>
        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
    background: "#f0f4f8",
    paddingBottom: 40
  },
  form: {
    width: "100%",
    maxWidth: 400,
    marginTop: 40,
    padding: 30,
    borderRadius: 12,
    boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 15
  },
  input: { padding: 12, borderRadius: 6, border: "1px solid #ccc", fontSize: 16 },
  button: {
    padding: "12px 20px",
    fontSize: 16,
    cursor: "pointer",
    backgroundColor: "#0B3D91",
    color: "white",
    border: "none",
    borderRadius: 6
  }
};
