// Creating Object
let student = {
  name: "Samarthak",
  program: "B.Tech AI",
  semester: 3,
  active: true
};

// accessing object
console.log(student.name);      
console.log(student["program"]);
let field = "semester";
console.log(student[field]);   
// console.log(student.field); undefined : object ma filed vanne key xaina vanxa.

// changing and updating value:
student.semester = 4;      
student.city = "Kathmandu";
console.log(student);

//deleting keys:
delete student.active;
console.log(student.active); 

// Checking keys : 
console.log("name" in student);   
console.log("age" in student);    
console.log(student.age);    

// key matra/ value matra/ ra key value lai pair ma niaklne tarika:
let marks = { math: 80, physics: 72, cs: 91 };
console.log(Object.keys(marks));    
console.log(Object.values(marks));   
console.log(Object.entries(marks));  

// accessing objects through loop:

for (let key in marks) {
  console.log(key, marks[key]);
}

// nested objects and array:
let student = {
  name: "Samarthak",
  skills: ["HTML", "CSS", "JS"],
  address: { city: "Kathmandu", country: "Nepal" }
};
console.log(student.skills[1]);        
console.log(student.address.city);    

// Array of Objects : 
let students = [
  { name: "Asha",  marks: 85 },
  { name: "Bikash", marks: 62 },
  { name: "Chandra", marks: 91 }
];

console.log(students[2].name);
console.log(students.length);    