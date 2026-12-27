function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);

  //error one if (points < 0 && points > 100) return null;
  //we should use || instead of &&
  if (points < 0 || points > 100) return null;

  let bonus = 0;

  if (hasBonus) {
    //error tow let bonus = 5;
    //The error is that we redefined it, rather than adjusting its value.
    bonus = 5;
  }

  //error three const total = pointsText + bonus;
  //The error is caused by adding a string value to a number.
  const total = points + bonus;
  if (total >= 90 && solved === 5) {
    //error fore return "Qualified";
    //the value must return "Finalist" not "Qualified"
    return "Finalist";
  }
  if (total >= 60 && solved >= 3) {
    //error five return "Finalist";
    //the value must return "Qualified" not "Finalist"
    return "Qualified";
  }
  //error six console.log("Eliminated");
  //You should use `return` instead of `console.log()`.
  return "Eliminated";
}

console.log(classifyPlayer("85", 5, true));
console.log(classifyPlayer("0", 2, false));
console.log(classifyPlayer("55", 3, false));
console.log(classifyPlayer("101", 5, false));
console.log(classifyPlayer("95", 5, false));
console.log(classifyPlayer("59", 3, true));
console.log(classifyPlayer("60", 2, true));
console.log(classifyPlayer("89", 4, false));
