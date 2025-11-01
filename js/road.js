// js/road.js
export class Road {
  constructor(ctx, width, height) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.slopePercent = 6;
    this.baseHorizontal = 100;
    this.scale = 1.5;
    this.roadLength = this.width * 0.75;
    this.showRoad = false; // Solo al simular
  }

  updateSlope(newSlope) {
    this.slopePercent = newSlope;
    this.draw();
  }

  updateBaseHorizontal(newBase) {
    this.baseHorizontal = newBase;
    this.draw();
  }

  calculateVertical() {
    return Math.abs((this.slopePercent / 100) * this.baseHorizontal);
  }

  drawAxes() {
    const centerX = this.width / 2;
    const centerY = this.height / 2;

    this.ctx.strokeStyle = "#666";
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([]);

    // Eje X
    this.ctx.beginPath();
    this.ctx.moveTo(50, centerY);
    this.ctx.lineTo(this.width - 50, centerY);
    this.ctx.stroke();

    // Eje Y
    this.ctx.beginPath();
    this.ctx.moveTo(centerX, 50);
    this.ctx.lineTo(centerX, this.height - 50);
    this.ctx.stroke();

    // Flechas
    const arrowSize = 10;
    this.ctx.beginPath();
    this.ctx.moveTo(this.width - 50, centerY);
    this.ctx.lineTo(this.width - 50 - arrowSize, centerY - arrowSize / 2);
    this.ctx.moveTo(this.width - 50, centerY);
    this.ctx.lineTo(this.width - 50 - arrowSize, centerY + arrowSize / 2);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(centerX, 50);
    this.ctx.lineTo(centerX - arrowSize / 2, 50 + arrowSize);
    this.ctx.moveTo(centerX, 50);
    this.ctx.lineTo(centerX + arrowSize / 2, 50 + arrowSize);
    this.ctx.stroke();

    // Etiquetas
    this.ctx.fillStyle = "#000";
    this.ctx.font = "bold 16px Roboto";
    this.ctx.textAlign = "center";
    this.ctx.fillText("X (ft)", this.width - 80, centerY - 10);
    this.ctx.textAlign = "right";
    this.ctx.fillText("Y (ft)", centerX - 15, 35);

    // Marcas
    const pxPer100ft = 100 * this.scale;
    for (let i = -5; i <= 5; i++) {
      if (i === 0) continue;
      const x = centerX + i * pxPer100ft;
      const y = centerY - i * pxPer100ft;
      if (x > 50 && x < this.width - 50) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, centerY - 5);
        this.ctx.lineTo(x, centerY + 5);
        this.ctx.stroke();
        this.ctx.fillStyle = "#555";
        this.ctx.font = "12px Roboto";
        this.ctx.textAlign = "center";
        this.ctx.fillText(`${i * 100}`, x, centerY + 25);
      }
      if (y > 50 && y < this.height - 50) {
        this.ctx.beginPath();
        this.ctx.moveTo(centerX - 5, y);
        this.ctx.lineTo(centerX + 5, y);
        this.ctx.stroke();
        this.ctx.fillText(`${i * 100}`, centerX - 25, y + 4);
      }
    }

    this.ctx.fillStyle = "#000";
    this.ctx.font = "12px Roboto";
    this.ctx.textAlign = "right";
    this.ctx.fillText("0", centerX - 8, centerY + 15);
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawAxes();

    const angle = Math.atan(this.slopePercent / 100);
    const centerX = this.width / 2;
    const centerY = this.height / 2;

    const maxHorizontal = this.width * 0.4;
    const maxVertical = this.height * 0.4;
    const desiredDx = this.roadLength * Math.cos(angle);
    const desiredDy = this.roadLength * Math.sin(angle);

    let scale = 1;
    if (
      Math.abs(desiredDx) > maxHorizontal ||
      Math.abs(desiredDy) > maxVertical
    ) {
      scale = Math.min(
        maxHorizontal / Math.abs(desiredDx),
        maxVertical / Math.abs(desiredDy)
      );
    }

    const actualLength = this.roadLength * scale;
    const endX = centerX + actualLength * Math.cos(angle);
    const endY = centerY - actualLength * Math.sin(angle);

    // LÍNEA SIEMPRE
    this.ctx.strokeStyle = "#d32f2f";
    this.ctx.lineWidth = 4;
    this.ctx.setLineDash([]);
    this.ctx.beginPath();
    this.ctx.moveTo(centerX, centerY);
    this.ctx.lineTo(endX, endY);
    this.ctx.stroke();

    // ETIQUETA
    this.ctx.fillStyle = "#d32f2f";
    this.ctx.font = "bold 20px Roboto";
    this.ctx.textAlign = "center";
    const sign = this.slopePercent >= 0 ? "+" : "";
    this.ctx.fillText(`${sign}${this.slopePercent}%`, endX, endY - 25);

    // CARRETERA ANCHA SOLO SI showRoad
    if (this.showRoad) {
      this.ctx.strokeStyle = "#222";
      this.ctx.lineWidth = 28;
      this.ctx.lineCap = "round";
      this.ctx.beginPath();
      this.ctx.moveTo(centerX, centerY);
      this.ctx.lineTo(endX, endY);
      this.ctx.stroke();

      this.ctx.setLineDash([12, 16]);
      this.ctx.strokeStyle = "#fff";
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.moveTo(centerX, centerY);
      this.ctx.lineTo(endX, endY);
      this.ctx.stroke();
      this.ctx.setLineDash([]);
    }
  }

  getRoadPath() {
    const angle = Math.atan(this.slopePercent / 100);
    const centerX = this.width / 2;
    const centerY = this.height / 2;

    const maxHorizontal = this.width * 0.4;
    const maxVertical = this.height * 0.4;
    const desiredDx = this.roadLength * Math.cos(angle);
    const desiredDy = this.roadLength * Math.sin(angle);

    let scale = 1;
    if (
      Math.abs(desiredDx) > maxHorizontal ||
      Math.abs(desiredDy) > maxVertical
    ) {
      scale = Math.min(
        maxHorizontal / Math.abs(desiredDx),
        maxVertical / Math.abs(desiredDy)
      );
    }

    return {
      startX: centerX,
      startY: centerY,
      length: this.roadLength * scale,
      angle: angle,
    };
  }

  enableRoad() {
    this.showRoad = true;
    this.draw();
  }

  disableRoad() {
    this.showRoad = false;
    this.draw();
  }
}
