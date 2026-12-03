let students = [
  { name: "Asha",    marks: 85 },
  { name: "Bikash",  marks: 62 },
  { name: "Chandra", marks: 91 },
  { name: "Dipesh",  marks: 45 }
];
let passed = students.filter(function(s) {
    if(s.marks>=60){
        return s.name;
    }
});
console.log(passed);
