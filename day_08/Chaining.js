let passedNames = students
  .filter(function(s) { return s.marks >= 60; }).map(function(s) { return s.name; });
console.log(passedNames); 