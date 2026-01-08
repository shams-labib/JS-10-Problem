function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

const r = isPalindrome("7,7");
console.log(r);
