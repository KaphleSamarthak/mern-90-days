function calculateBill(price, qty){
    const VAT_RATE = 13;
    const discount=10;
    let total=price*qty;
    if(total>=5000){
        let discount_amt = (discount/100)*total;
        total=total-discount_amt;
    }
    let VAT_AMT=(VAT_RATE/100)*total;
    total=total+VAT_AMT;
    return total;
}
let bill1=(calculateBill(1500,4));
let bill2=(calculateBill(100,2));
console.log(bill1);
console.log(bill2);
