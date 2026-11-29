let x=2;
const target=2;
let lr=0.1;
let w=0.5;

function predict(w_1,x_1){
    return w_1*x_1;
}
for(let i=1; i<=5;i++){
    let output=predict(w,x);
    let error=target-output;
    w=w+lr*error*x;
    console.log("Epoch = ",i);
    console.log(w);
}