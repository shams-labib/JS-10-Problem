function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }
  return sum;
}

const helogelo = sumArray([5, 78, 421, 52, 6]);
console.log(helogelo);
