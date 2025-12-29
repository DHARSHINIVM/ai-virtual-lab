export default function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>LabLogic AI</h1>
    </header>
  );
}

const styles = {
  header: {
    width: "100%",
    padding: "20px 40px",
    backgroundColor: "#0B3D91",
    color: "white",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    marginBottom: 30,
    position: "sticky",
    top: 0,
    zIndex: 1000
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: "bold",
    fontFamily: "Arial, sans-serif"
  }
};
