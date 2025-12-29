import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import "../styles/dashboard-ai.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const subjects = {
    Physics: ["Ohms Law"],
    Chemistry: ["Titration"]
  };

  return (
    <div className="dashboard-ai">

      {/* HEADER */}
      <div className="dashboard-header">
        <div className="dashboard-title">LabLogic AI : Student Portal</div>

        <div className="student-profile">
          <div className="student-avatar" />
          <div className="student-info">
            <div>Student Name</div>
            <div style={{ fontSize: "0.75rem", opacity: 0.7 }}>
              AI-Guided Virtual Labs
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="dashboard-body">

        {/* LEFT COLUMN – SUBJECTS */}
        <div className="dashboard-column left">
          <div className="section-title">Current Subjects</div>

          {Object.keys(subjects).map(subject => (
            <div key={subject} className="subject-card">
              <div className="subject-title">{subject}</div>
              <div className="lab-tag">Virtual Lab</div>
            </div>
          ))}
        </div>

        {/* CENTER COLUMN – VIRTUAL LABS */}
        <div className="dashboard-column center">
          <div className="section-title">Virtual Labs</div>

          {Object.entries(subjects).map(([subject, experiments]) =>
            experiments.map(exp => (
              <div key={exp} className="experiment-card">
                <div>
                  <div className="experiment-title">{exp}</div>
                  <div style={{ fontSize: "0.8rem", opacity: 0.7 }}>
                    {subject} Lab
                  </div>
                </div>

                <button
                  className="start-btn"
                  onClick={() => navigate(`/experiment/${exp}`)}
                >
                  START LAB
                </button>
              </div>
            ))
          )}
        </div>

        {/* RIGHT COLUMN – ANNOUNCEMENTS */}
        <div className="dashboard-column right">
          <div className="section-title">Announcements & Resources</div>

          <div className="announcement">
            🔔 New Ohm’s Law virtual lab available
          </div>
          <div className="announcement">
            🧪 Titration lab walkthrough updated
          </div>
          <div className="announcement">
            📘 AI guidance improved for experiments
          </div>
          
        </div>

      </div>
    </div>
  );
}
