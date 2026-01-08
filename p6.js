function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }
  return sum;
}

const helogelo = sumArray([10, 10, 10]);
console.log(helogelo);
