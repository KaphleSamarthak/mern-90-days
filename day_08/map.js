let prices = [100, 250, 400, 80, 600];

let discounted = prices.map(function(p) {
  return p * 0.9;
});

console.log(discounted); 
console.log(prices);      

let students = [
  { name: "Asha",    marks: 85 },
  { name: "Bikash",  marks: 62 },
  { name: "Chandra", marks: 91 },
  { name: "Dipesh",  marks: 45 }
];

let names = students.map(function(s) {
  return s.name;
});
console.log(names);  // [ 'Asha', 'Bikash', 'Chandra', 'Dipesh' ]