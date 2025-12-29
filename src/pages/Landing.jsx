import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <Header />
      <div style={styles.content}>
        <div style={styles.left}>
          <h2 style={styles.subtitle}>AI-Guided Virtual Lab</h2>
          <p style={styles.desc}>
            Perform experiments virtually with real-time guidance, mistake detection, and step-by-step AI explanations.
          </p>
          <ul style={styles.list}>
            <li>🔬 Step-by-step guidance</li>
            <li>⚡ Real-time mistake detection</li>
            <li>📘 Conceptual explanations</li>
            <li>💻 No expensive hardware required</li>
          </ul>
        </div>
        <div style={styles.right}>
          <button style={styles.button} onClick={() => navigate("/login")}>
            Student Login
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(to right, #f0f4f8, #d0e6f7)",
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column"
  },
  content: {
    display: "flex",
    flex: 1,
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },
  left: {
    flex: 2,
    minWidth: 300,
    maxWidth: 600,
    padding: 20
  },
  right: {
    flex: 1,
    minWidth: 250,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  subtitle: { fontSize: 36, color: "#0B3D91", marginBottom: 20 },
  desc: { fontSize: 18, marginBottom: 20 },
  list: { fontSize: 16, lineHeight: 2 },
  button: {
    padding: "20px 40px",
    fontSize: 18,
    cursor: "pointer",
    backgroundColor: "#0B3D91",
    color: "white",
    border: "none",
    borderRadius: 8,
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  }
};
