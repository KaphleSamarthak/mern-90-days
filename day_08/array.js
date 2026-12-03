let marks=[50,93,76,81,89];
let total=0;
for(let i=0; i<marks.length; i++){ // yesle 0 dekhi array ko length samma jana lagauxa ra hark choti i lai 1 le badhauna lauxa
    console.log(marks[i]);
    total=total+marks[i]; //total=0+marks vanne array ko i vanne index ma j xa tyo sanga add gara vanxa.
}
let average = total/marks.length;
console.log(average);

let cities=["Kathmandu", "Pokhara", "Lalitpur",21,true];
cities.push("Bhaktapur");
console.log(cities.length);
console.log(cities[cities.length-1])