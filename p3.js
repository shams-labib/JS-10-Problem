function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

const r = isPalindrome("7,a, ,9,4,5,6");
console.log(r);
