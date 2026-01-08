function findMax(arr) {
  let max = arr[0];

  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

const hello = findMax([88, 95, 110, 5, 63, 5, 55, 9, 25]);
console.log(hello);
