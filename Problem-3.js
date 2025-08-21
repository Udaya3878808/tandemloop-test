function generateSeriesProblem3(a) {
  const count = a % 2 === 1 ? a : a - 1; 
  const series = [];
  for (let i = 0; i < count; i++) {
    series.push(2 * i + 1); 
  }
  return series;
}


console.log(generateSeriesProblem3(1)); 
console.log(generateSeriesProblem3(2)); 
console.log(generateSeriesProblem3(3)); 
console.log(generateSeriesProblem3(4)); 
console.log(generateSeriesProblem3(5)); 
console.log(generateSeriesProblem3(6)); 
