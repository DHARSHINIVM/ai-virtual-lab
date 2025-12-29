const AFRAME = window.AFRAME;
AFRAME.registerComponent("draggable", {
  init() {
    this.dragging = false;

    this.el.addEventListener("mousedown", () => {
      this.dragging = true;
      this.el.setAttribute("scale", "1.1 1.1 1.1");
    });

    window.addEventListener("mouseup", () => {
      this.dragging = false;
      this.el.setAttribute("scale", "1 1 1");
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.dragging) return;

      const x = (e.clientX / window.innerWidth - 0.5) * 6;
      const y = (0.5 - e.clientY / window.innerHeight) * 4;

      this.el.setAttribute("position", `${x} ${y} 0`);
    });
  }
});
