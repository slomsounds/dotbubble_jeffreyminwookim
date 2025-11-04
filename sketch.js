let spaceX = 20, spaceY = 20;
let waves = []; // store wave events created by mouse clicks

function setup() {
  createCanvas(windowWidth, windowHeight);
  noFill();
}

function draw() {
  // prevent division by zero when mouseY == 0
  const bBlue = (mouseY !== 0) ? mouseX / mouseY : 0;
  background(mouseX - 50, mouseY - 50, bBlue, 100);

  // remove old waves (lifetime = 3 seconds)
  const now = millis();
  waves = waves.filter(w => now - w.startTime < 3000);

  // wave parameters
  const speed = 220;   // expansion speed in pixels per second
  const widthBand = 10; // wave ring thickness (distance tolerance)
  const strength = 12; // how much the wave increases the diameter

  // nested loop for grid pattern
  for (let x = 0; x < width; x += spaceX) 
  {
    for (let y = 0; y < height; y += spaceY) 
    {

      // base diameter: smaller when farther from the mouse
      let dToMouse = dist(x, y, mouseX, mouseY);
      let diam = map(dToMouse, 0, width / 3, 30, 2);
      diam = max(diam, 2);

      // checkerboard color pattern
      let col = x / spaceX;
      let row = y / spaceY;
      if (col % 2 == row % 2) 
      {
        stroke(mouseX - 100);
      } else 
      {
        stroke(255, 255 - mouseY, 255);
      }

      // add extra diameter from active waves
      let add = 0;
      for (let w of waves) {
        let age = (now - w.startTime) / 1000.0;  // seconds since creation
        let radius = speed * age;                // current wave radius
        let distToCenter = dist(x, y, w.x, w.y);
        let ringdelta = abs(distToCenter - radius); // distance from wave ring

        if (ringdelta < widthBand) {
          // closer to the ring center = larger expansion
          // linear fade: 0~widthBand = strength~0
          add += map(ringdelta, widthBand, 0, 0, strength);
        }
      }

      ellipse(x, y, diam + add);
    }
  }
}

// called whenever the mouse is clicked
function mousePressed() {
  waves.push({
    x: mouseX,
    y: mouseY,
    startTime: millis()
  });
}