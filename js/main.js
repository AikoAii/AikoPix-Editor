import { palette } from "./palette.js";
import { pixelArt } from "./pixelArt.js";
import { draw, drawGrid } from "./renderer.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const rows = pixelArt.length;
const cols = pixelArt[0].length;

const screenWidth = window.innerWidth;

//scaling
let pixelSize = Math.floor((screenWidth * 0.5) / cols);
pixelSize = Math.max(12, Math.min(pixelSize, 40));

//set canvas
canvas.width = cols * pixelSize;
canvas.height = rows * pixelSize;

//render
draw(ctx, pixelArt, palette, pixelSize);
drawGrid(ctx, pixelSize, rows, cols);