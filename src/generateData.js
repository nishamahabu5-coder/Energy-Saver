
// EnergySaver - Historical Data Generator

const classrooms = [
  "Classroom 1",
  "Classroom 2",
  "Classroom 3",
  "Classroom 4",
  "Classroom 5",
  "Classroom 6"
];

const readings = [];

for (let day = 0; day < 21; day++) {
  for (let hour = 0; hour < 24; hour++) {
    for (let room = 0; room < 6; room++) {

      let students = 0;
      let power = 0;

      // College working hours
      if (hour >= 9 && hour <= 16) {
        students = Math.floor(Math.random() * 40) + 1;
        power = Math.floor(Math.random() * 300) + 200;
      } else {
        // Empty classroom
        students = 0;
        power = Math.floor(Math.random() * 100) + 100;
      }

      // Add some waste cases
      if (room === 1 && hour === 18) {
        students = 0;
        power = 320;
      }

      readings.push({
        day: day + 1,
        hour: hour,
        classroom: classrooms[room],
        power: power,
        students: students
      });
    }
  }
}

console.log("Historical Data Created!");
console.log("Total Readings:", readings.length);
console.log(readings.slice(0, 10));

export default readings;
