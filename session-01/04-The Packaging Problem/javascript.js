function minBoxes(items, largeBoxes, smallBoxes) {
  if (items === 0) {
    return 0;
  }

  let maxLarge = (items - (items % 5)) / 5;

  if (maxLarge > largeBoxes) {
    maxLarge = largeBoxes;
  }

  let largeUsed = -1;
  let remainingItems = 0;

  if ((items - maxLarge * 5) % 3 === 0) {
    largeUsed = maxLarge;
    remainingItems = items - largeUsed * 5;
  } else if (maxLarge >= 1 && (items - (maxLarge - 1) * 5) % 3 === 0) {
    largeUsed = maxLarge - 1;
    remainingItems = items - largeUsed * 5;
  } else if (maxLarge >= 2 && (items - (maxLarge - 2) * 5) % 3 === 0) {
    largeUsed = maxLarge - 2;
    remainingItems = items - largeUsed * 5;
  }

  if (largeUsed === -1) {
    return -1;
  }

  let smallUsed = remainingItems / 3;

  if (smallUsed > smallBoxes) {
    return -1;
  }

  return largeUsed + smallUsed;
}

console.log(minBoxes(11, 2, 2));
console.log(minBoxes(15, 3, 5));
console.log(minBoxes(7, 10, 10));
console.log(minBoxes(0, 2, 3));
