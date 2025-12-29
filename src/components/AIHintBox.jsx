export default function AIHintBox({ message }) {
  return (
    <div style={{
      background: "#0f172a",
      color: "#e5e7eb",
      padding: "12px",
      borderRadius: "8px",
      marginTop: "10px"
    }}>
      🤖 <strong>LabLogic AI:</strong> {message}
    </div>
  );
}
