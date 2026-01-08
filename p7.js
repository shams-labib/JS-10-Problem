function findEvenNumbers(arr) {
  let even = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      even.push(num);
    }
  }
  return even;
}

const r = findEvenNumbers([44, 2, 23, 56, 12, 51, 23]);
console.log(r);
