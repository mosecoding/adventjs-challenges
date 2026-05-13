function manufactureGifts(giftsToProduce) {
  const result = [];

  for (const item of giftsToProduce) {
    if (typeof item.quantity !== "number" || item.quantity <= 0) continue;

    for (let i = 0; i < item.quantity; i++) {
      result.push(item.toy);
    }
  }

  return result;
}

const production1 = [
  { toy: "car", quantity: 3 },
  { toy: "doll", quantity: 1 },
  { toy: "ball", quantity: 2 },
];

const result1 = manufactureGifts(production1);
console.log(result1);
// ['car', 'car', 'car', 'doll', 'ball', 'ball']

const production2 = [
  { toy: "train", quantity: 0 },
  { toy: "bear", quantity: -2 },
  { toy: "puzzle", quantity: 1 },
];

const result2 = manufactureGifts(production2);
console.log(result2);
// ['puzzle']

const production3 = [];

const result3 = manufactureGifts(production3);
console.log(result3);
// []
