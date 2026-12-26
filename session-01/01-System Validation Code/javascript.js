function ValidateCode(code) {
  code = code.trim();

  if (code.length !== 8) {
    return "Invalid Format";
  }

  let course = code.slice(0, 2);
  if (course !== "JS" && course !== "CS") {
    return "Invalid Format";
  }

  if (code[2] !== "-" || code[6] !== "-") {
    return "Invalid Format";
  }

  if (
    code[3] < "0" ||
    code[3] > "9" ||
    code[4] < "0" ||
    code[4] > "9" ||
    code[5] < "0" ||
    code[5] > "9" ||
    code[7] < "0" ||
    code[7] > "9"
  ) {
    return "Invalid Format";
  }

  let numbers = code.slice(3, 6);
  if (numbers === "000") {
    return "Invalid Format";
  }

  let sum = code[3] * 1 + code[4] * 2 + code[5] * 3;
  let Digit = sum % 10;
  if (Digit !== Number(code[7])) {
    return "Invalid Check Digit";
  }

  return "Valid";
}
console.log(ValidateCode("JS-482-6"));
console.log(ValidateCode(" CS-123-4 "));
console.log(ValidateCode("JS-007-1"));
console.log(ValidateCode("JS-482-9"));
console.log(ValidateCode("IT-482-6"));
console.log(ValidateCode("JS-000-0"));
console.log(ValidateCode("JS-4A2-6"));
console.log(ValidateCode("JS482-6"));
console.log(ValidateCode("js-482-6"));
console.log(ValidateCode("JS-482-X"));
