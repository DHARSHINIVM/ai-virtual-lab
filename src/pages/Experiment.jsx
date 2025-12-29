import Header from "../components/Header";
import { useEffect, useState } from "react";
import "aframe";

/* ================= REGISTER DRAG COMPONENT (ONCE) ================= */
if (!AFRAME.components["drag-object"]) {
  AFRAME.registerComponent("drag-object", {
    init() {
      this.dragging = false;
      this.camera = document.querySelector("[camera]").getObject3D("camera");
      this.raycaster = new THREE.Raycaster();
      this.mouse = new THREE.Vector2();

      this.onMouseDown = () => {
        this.dragging = true;
      };

      this.onMouseUp = () => {
        if (!this.dragging) return;
        this.dragging = false;

        const pos = this.el.object3D.position;

        // TABLE DROP ZONE
        if (pos.x > -1 && pos.x < 1 && pos.z < -1.5) {
          window.performAction(this.el.id);
        }
      };

      this.onMouseMove = (e) => {
        if (!this.dragging) return;

        this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);

        const ground = document.querySelector("#ground");
        if (!ground) return;

        const intersects = this.raycaster.intersectObject(
          ground.object3D,
          true
        );

        if (intersects.length > 0) {
          const point = intersects[0].point;
          this.el.object3D.position.set(point.x, 0.4, point.z);
        }
      };

      this.el.addEventListener("mousedown", this.onMouseDown);
      window.addEventListener("mouseup", this.onMouseUp);
      window.addEventListener("mousemove", this.onMouseMove);
    },

    remove() {
      this.el.removeEventListener("mousedown", this.onMouseDown);
      window.removeEventListener("mouseup", this.onMouseUp);
      window.removeEventListener("mousemove", this.onMouseMove);
    },
  });
}

/* ================= MAIN COMPONENT ================= */
export default function Experiment() {
  const [step, setStep] = useState(0);
  const [message, setMessage] = useState(
    "🤖 Step 1: Drag the conical flask onto the table."
  );
  const [progress, setProgress] = useState(0);
  const [score, setScore] = useState(0);

  /* ================= ACTION HANDLER ================= */
  const performAction = (object) => {
    if (step === 0 && object === "flask") {
      const dummyAI =
        "The conical flask holds the analyte solution. Placing it on the table ensures stability and prevents spillage during titration.";

      setMessage(`✅ Correct!\n\n${dummyAI}`);
      setStep(1);
      setProgress(50);
      setScore(50);
    }

    else if (step === 1 && object === "burette") {
      const dummyAI =
        "The burette delivers the titrant accurately. Keeping it vertical ensures precise volume measurement.";

      setMessage(`🎉 Experiment Completed!\n\n${dummyAI}`);
      setStep(2);
      setProgress(100);
      setScore(100);
    }

    else {
      setMessage("❌ Wrong step. Follow the correct experiment order.");
    }
  };

  /* ================= SAFE GLOBAL BINDING ================= */
  useEffect(() => {
    window.performAction = performAction;
    return () => delete window.performAction;
  }, [step]);

  return (
    <>
      <Header />

      <div
        style={{
          position: "relative",
          height: "100vh",
          width: "100vw",
          background: "#0f172a",
        }}
      >
        {/* ================= INSTRUCTION PANEL ================= */}
        <div
          style={{
            position: "absolute",
            top: "90px",
            right: "20px",
            width: "320px",
            padding: "16px",
            background: "rgba(15, 23, 42, 0.95)",
            border: "2px solid #38bdf8",
            borderRadius: "12px",
            color: "#e5faff",
            fontSize: "14px",
            lineHeight: "1.5",
            zIndex: 10,
            boxShadow: "0 0 20px rgba(56,189,248,0.4)",
          }}
        >
          <h3 style={{ margin: "0 0 8px", color: "#38bdf8" }}>
            🧪 Experiment Instructions
          </h3>
          <div style={{ whiteSpace: "pre-line" }}>{message}</div>
        </div>

        {/* ================= PROGRESS PANEL ================= */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            width: "300px",
            padding: "14px",
            background: "rgba(15,23,42,0.95)",
            borderRadius: "12px",
            border: "1px solid #22d3ee",
            color: "#e0faff",
            zIndex: 10,
          }}
        >
          <div style={{ marginBottom: "6px", fontWeight: "bold" }}>
            🔬 Progress: {progress}%
          </div>

          <div
            style={{
              height: "10px",
              background: "#1e293b",
              borderRadius: "6px",
              overflow: "hidden",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #22d3ee, #38bdf8)",
                transition: "width 0.4s ease",
              }}
            />
          </div>

          <div>⭐ Score: {score}</div>
        </div>

        {/* ================= 3D SCENE ================= */}
        <a-scene embedded>
          <a-entity camera position="0 1.6 4" />
          <a-entity cursor="rayOrigin: mouse" />
          <a-entity light="type: ambient; intensity: 1.2" />

          <a-plane
            id="ground"
            position="0 0 -2"
            rotation="-90 0 0"
            width="20"
            height="20"
            visible="false"
          />

          <a-box
            position="0 0 -2"
            width="5"
            height="0.2"
            depth="4"
            color="#5b3a29"
          />

          {/* FLASK */}
          <a-entity id="flask" drag-object position="-3 0.4 -2">
            <a-cone
              radius-bottom="0.45"
              radius-top="0.15"
              height="0.8"
              color="#6EC6FF"
            />
            <a-text
              value="Conical Flask"
              position="0 1.2 0"
              align="center"
              color="#fff"
              scale="0.6 0.6 0.6"
            />
          </a-entity>

          {/* BURETTE */}
          <a-entity id="burette" drag-object position="3 0.4 -2">
            <a-box width="0.8" height="0.1" depth="0.6" color="#333" />
            <a-cylinder
              position="0 1.2 0"
              radius="0.05"
              height="2.4"
              color="#555"
            />
            <a-cylinder
              position="0.15 1.8 0"
              radius="0.05"
              height="2"
              color="#fff"
            />
            <a-text
              value="Burette with Stand"
              position="0 3 0"
              align="center"
              color="#fff"
              scale="0.6 0.6 0.6"
            />
          </a-entity>
        </a-scene>
      </div>
    </>
  );
}
