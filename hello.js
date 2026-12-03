console.log("PlantPal is Growing!")

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Tulip", moisture: 30 },// A plant with a moisture of 30 should not need water, only if it is less than 30 then it needs water.
  { name: "Rose", moisture: 25 },
  { name: "Sunflower", moisture: 92 },
];

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));