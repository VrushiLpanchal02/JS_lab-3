// Lab 3 - Sphero Bolt Obstacle Course
// Student: Vrushil Panchal
// Student ID: 200628377

let totalDistance = 0;
let turns = 0;
let bumps = 0;

async function onCollision() {
  bumps++;
  await speak("Obstacle detected", false);
}

registerEvent(EventType.onCollision, onCollision);

async function move(heading, speed, time) {
  await roll(heading, speed, time);
  totalDistance += speed * time;
}

async function startProgram() {
  await speak("Starting obstacle course", false);
  setMainLed({ r: 0, g: 200, b: 120 });

  await move(0, 60, 2);
  turns++;

  await move(90, 60, 1.5);
  turns++;

  await move(0, 60, 2.5);

  await roll(0, 0, 0.3);

  console.log("Distance:", totalDistance.toFixed(1));
  console.log("Turns:", turns);
  console.log("Collisions:", bumps);

  await speak("Course complete", false);
}