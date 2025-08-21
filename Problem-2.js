function generatorSeries(a) {
  let series = [];
  for (let i = 0; i < a; i++) {
    series.push(2 * i + 1);
  }
  return series;
}

console.log(generatorSeries(1));
console.log(generatorSeries(2));
console.log(generatorSeries(3));
console.log(generatorSeries(4));
