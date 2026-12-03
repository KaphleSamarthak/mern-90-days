let students=[
    {name:"Vishnu", program:"AI", marks:{math:85, cs:90, physics:70}},
    {name:"Parshuram", program:"AI", marks:{math:55, cs:62, physics:48}},
    {name:"Ram", program:"CS", marks:{math:92, cs:88, physics:95}},
    {name:"Krishna", program:"CS", marks:{math:40, cs:58, physics:38}},
    {name:"Arjun", program:"AI", marks:{math:78, cs:81, physics:66}}
];

name_array=students.map(function(student){
    return student.name;
});
console.log(name_array);
console.log(students[students.length-1].marks.cs);

avg_marks=students.map(function({name,marks}){
    average=(marks.cs+marks.math+marks.physics)/3
    return {name,average };
});
console.log(avg_marks);


/*pass_std= students.filter(function({marks}){
    return ((marks.cs + marks.math +marks.physics)/3)>60;
});
console.log(pass_std) yesko satta hami*/

pass_std=avg_marks.filter(function({average}){
    return average>60;
});
console.log(pass_std) // yeha average rakheko karan chai map gareko array ma already average xa ra hamile map garera
                     //  aako array ma kaam gareyko le garda rakhna mileko ho


sum= students.reduce(function(acc,{marks}){
    add=acc+marks.cs;
    return add;
},0);
class_average=sum/students.length;
console.log(class_average);

filter_array=students.filter(function({program}){
    return program==="AI";
}).map(function({name}){
    return name;
});
console.log(filter_array);

new_std=[{name:"Sita", program:"CS", marks:{math:70, cs:75, physics:80}}];
new_arr=[...students,new_std];
console.log(new_arr);

let vishnu=students[0];
let updatedVishnu={
    ...vishnu,
    marks:{...vishnu.marks,cs:95}
};
console.log(updatedVishnu.marks.cs);
console.log(students[0].marks.cs);

function average(...nums){
    let add=nums.reduce(function(acc,s){
       let sum=acc+s;
        return sum;
    },0);
    let avg=add/nums.length;
    return avg;
}
console.log(average(80,90))