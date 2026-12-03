    let base={name:"Samarthak", semester:3};
    let extra={semester:4, city:"Dhulikhel"};

    let merged={...base,...extra};
    let reversed={...extra,...base};

    console.log(merged);
    console.log(reversed);

    function total (first, ...others){
        return first+others.length;
    };
    console.log(total(10,20,30,40));