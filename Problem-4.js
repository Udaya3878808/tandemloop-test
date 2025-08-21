function multiplesCount(arr) {
  let result = {};
  for (let i = 1; i <= 9; i++) {
    let count = arr.filter(num => num % i === 0).length;
    result[i] = count;
  }
  return result;
}


let numbers = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
console.log(multiplesCount(numbers));

