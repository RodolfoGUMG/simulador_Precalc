// js/ui.js
export class UI {
  constructor(road, car, ctx) {
    this.road = road;
    this.car = car;
    this.ctx = ctx;

    this.deltaY = document.getElementById("deltaY");
    this.slopePercentInput = document.getElementById("slopePercentInput"); // % directo
    this.solveAndSimulateBtn = document.getElementById("solveAndSimulateBtn");
    this.resultSection = document.getElementById("resultSection");
    this.resultValue = document.getElementById("resultValue");
    this.slopeMValue = document.getElementById("slopeMValue");

    this.playPauseBtn = document.getElementById("playPauseBtn");
    this.slowModeBtn = document.getElementById("slowModeBtn");

    this.hasSolved = false;
  }

  init() {
    this.road.draw();
    this.car.draw();

    this.solveAndSimulateBtn.addEventListener("click", () => {
      this.solveAndSimulate();
    });

    this.playPauseBtn.addEventListener("click", () => {
      if (!this.hasSolved) return;
      this.car.toggleAnimation();
      this.playPauseBtn.textContent = this.car.animating
        ? "Detener"
        : "Iniciar Simulación";
      if (this.car.animating) {
        this.road.enableRoad();
      } else {
        this.road.disableRoad();
      }
    });

    this.slowModeBtn.addEventListener("click", () => {
      this.car.toggleSlowMode();
      this.slowModeBtn.textContent = `Modo Lento: ${
        this.car.slowMode ? "On" : "Off"
      }`;
    });
  }

  solveAndSimulate() {
    const dy = parseFloat(this.deltaY.value);
    const slopePercent = parseFloat(this.slopePercentInput.value);

    if (isNaN(dy) || isNaN(slopePercent)) {
      alert("Por favor ingresa valores válidos");
      return;
    }

    if (slopePercent === 0) {
      alert("La pendiente no puede ser 0%");
      return;
    }

    const m = slopePercent / 100;
    const dx = dy / m;

    this.road.updateSlope(slopePercent);
    this.road.updateBaseHorizontal(Math.abs(dx));

    this.resultValue.textContent = Math.abs(dx).toFixed(1);
    this.slopeMValue.textContent = m.toFixed(4);
    this.resultSection.style.display = "block";

    this.playPauseBtn.disabled = false;
    this.hasSolved = true;

    this.road.disableRoad();
    this.road.draw();
    this.car.draw();
  }
}
