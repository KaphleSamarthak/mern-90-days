let products = [
  { title: "Laptop",  price: 90000 },
  { title: "Mouse",   price: 1500 },
  { title: "Monitor", price: 25000 },
  { title: "Cable",   price: 500 }
];
let title=products.map(function(product){
    return product.title;
});
console.log(title);

let new_products=products.filter(function(product){
    return product.price>2000;
});
console.log(new_products);

let total_price=products.reduce(function(sum,product){
    return sum+product.price;
},0);
console.log(total_price);

let names=products
.filter(function(product){return product.price>2000})
.map(function(each_product){return each_product.title});
console.log(names);