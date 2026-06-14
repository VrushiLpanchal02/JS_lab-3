// Lab 3 - Sphero Bolt Obstacle Course
// Student: Vrushil Panchal
// Student ID: 200628377

let totalDistance = 0;
let turns = 0;
let bumps = 0;

async function startProgram() {
  await speak("Starting obstacle course", false);
  setMainLed({ r: 0, g: 200, b: 120 });
}