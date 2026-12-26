function calculateBaseFee(minutes) {
  if (minutes <= 15) {
    return 0;
  }

  let remainigMinutes = minutes - 15;
  let blocks = 0;
  let fee = 0;

  while (remainigMinutes > 0) {
    blocks++;

    if (blocks <= 4) {
      fee += 2;
    } else {
      fee += 3;
    }

    remainigMinutes -= 15;
  }

  return fee;
}
function calculateDiscount(amount, isMember, hascoupon) {
  let memberdiscount = 0;
  let coupondiscount = 0;

  if (isMember) {
    memberdiscount = amount * 0.25;
  }

  if (hascoupon) {
    coupondiscount = 6;
  }

  if (memberdiscount > coupondiscount) {
    return memberdiscount;
  } else {
    return coupondiscount;
  }
}
function calculateParkingFee(minutes, isMember, hascoupon) {
  if (minutes < 0) {
    return null;
  }

  let amount = calculateBaseFee(minutes);

  if (amount > 30) {
    amount = 30;
  }

  let discount = calculateDiscount(amount, isMember, hascoupon);

  let finalamount = amount - discount;
  if (finalamount < 0) {
    return 0;
  }

  return finalamount;
}
console.log(calculateParkingFee(15, false, false));
console.log(calculateParkingFee(16, false, false));
console.log(calculateParkingFee(75, false, false));
console.log(calculateParkingFee(76, false, false));
console.log(calculateParkingFee(76, true, false));
console.log(calculateParkingFee(16, false, true));
console.log(calculateParkingFee(90, true, true));
console.log(calculateParkingFee(151, true, true));
console.log(calculateParkingFee(240, false, false));
console.log(calculateParkingFee(240, true, true));
console.log(calculateParkingFee(-10, true, false));
