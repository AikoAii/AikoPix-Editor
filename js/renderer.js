export function draw(ctx, pixelArt, palette, pixelSize) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  for (let y = 0; y < pixelArt.length; y++) {
    for (let x = 0; x < pixelArt[y].length; x++) {
      const value = pixelArt[y][x];
      const color = palette[value];

      if (color !== null && color !== undefined) {
        ctx.fillStyle = color;

        ctx.fillRect(
          x * pixelSize,
          y * pixelSize,
          pixelSize - 1,
          pixelSize - 1
        );
      }
    }
  }
}

// GRID PIXEL
export function drawGrid(ctx, pixelSize, rows, cols) {
  const width = cols * pixelSize;
  const height = rows * pixelSize;

  ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
  ctx.lineWidth = 1;

  for (let x = 0; x <= width; x += pixelSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = 0; y <= height; y += pixelSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}