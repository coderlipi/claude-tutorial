// Three small helpers. Each one has a bug.

// 1. Average of a list of numbers
function average(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total / numbers.length;
}

// 2. True if the person is 18 or older
function isAdult(age) {
  return age >= 18;
}

// 3. City name from a user object
function getCity(user) {
  return user?.address?.city ?? "Unknown";
}

module.exports = { average, isAdult, getCity };
