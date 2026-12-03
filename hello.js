console.log("PlantPal is Growing!")

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  // Added 3 more plants
  // 30 is still hydrated. < 30 is fine as is.
  { name: "Tulip", moisture: 30 },
  { name: "Rose", moisture: 25 },
  { name: "Sunflower", moisture: 92 },
];

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));