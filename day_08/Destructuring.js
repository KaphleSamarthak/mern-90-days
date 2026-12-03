let student= { name: "Samarthak", program: "B.Tech AI", semester: 3 };

let { name:Sname, program } = student;

console.log(name);   
console.log(program);   

function show({ name, marks }) {
  console.log(name + " ko marks " + marks);
}

show({ name: "Asha", marks: 85 });