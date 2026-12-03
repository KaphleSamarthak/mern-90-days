let prices = [100, 250, 400, 80, 600];

let total = prices.reduce(function(acc, p) {
  return acc + p;
}, 0); // yeha 0 vaneko acc=0 garya ho. acc vaneko hami loop vanda aagadi laune sum=0 jasto ho.
console.log(total);  