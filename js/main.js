import { Road } from "./road.js";
import { Car } from "./car.js";
import { UI } from "./ui.js";

const canvas = document.getElementById("simulationCanvas");
const ctx = canvas.getContext("2d");

const road = new Road(ctx, canvas.width, canvas.height);
const car = new Car(ctx, road);
const ui = new UI(road, car, ctx);

ui.init();
