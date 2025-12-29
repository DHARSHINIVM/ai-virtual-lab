import Header from "../components/Header";

export default function TeacherDashboard() {
  const analytics = [
    { experiment: "Ohm’s Law", mistake: "Incorrect circuit connection" },
    { experiment: "Titration", mistake: "Wrong indicator selection" }
  ];

  return (
    <div style={styles.container}>
      <Header />
      <h2 style={styles.title}>Teacher Analytics</h2>
      <p>Most common mistakes by students:</p>
      <ul>
        {analytics.map((item, i) => (
          <li key={i} style={styles.item}>
            <strong>{item.experiment}:</strong> {item.mistake}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    width: "100%",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
    background: "#f0f4f8"
  },
  title: { color: "#0B3D91" },
  item: { marginBottom: 10 }
};
