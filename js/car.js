// js/car.js
export class Car {
  constructor(ctx, road) {
    this.ctx = ctx;
    this.road = road;
    this.position = 0;
    this.speed = 0.004;
    this.animating = false;
    this.slowMode = false;
    this.carImage = new Image();
    this.carImage.src = "assets/car_red.svg";
    this.carWidth = 60;
    this.carHeight = 30;
    this.offsetY = -3;
  }

  toggleAnimation() {
    this.animating = !this.animating;
    if (this.animating) this.animate();
    else this.draw(); // Mostrar carro estático al detener
  }

  toggleSlowMode() {
    this.slowMode = !this.slowMode;
  }

  animate() {
    if (!this.animating) return;

    this.ctx.clearRect(0, 0, this.road.width, this.road.height);
    this.road.draw();

    this.position += this.speed * (this.slowMode ? 0.25 : 1);
    if (this.position > 1) this.position = 0;

    this.draw();
    requestAnimationFrame(() => this.animate());
  }

  draw() {
    const path = this.road.getRoadPath();

    const x = path.startX + this.position * path.length * Math.cos(path.angle);
    const y = path.startY - this.position * path.length * Math.sin(path.angle);

    const baseLength = this.road.roadLength;
    const actualLength = path.length;
    const scale = actualLength / baseLength;

    this.ctx.save();
    this.ctx.translate(x, y + this.offsetY);
    this.ctx.rotate(path.angle);
    this.ctx.scale(scale, scale);

    this.ctx.drawImage(
      this.carImage,
      -this.carWidth / 2,
      -this.carHeight / 2,
      this.carWidth,
      this.carHeight
    );

    this.ctx.restore();
  }
}
