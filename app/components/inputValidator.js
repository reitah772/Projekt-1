function isValidNumber(num) {
  return !isNaN(num) && num >= 1 && num <= 100;
}

module.exports = { isValidNumber };
