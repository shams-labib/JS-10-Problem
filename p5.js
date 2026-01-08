function removeDuplicates(arr) {
  let unique = [];

  for (let num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }
  return unique;
}

const boltu = removeDuplicates([1, 1, 12, 35, 2, 53, 3, 3]);
console.log(boltu);
