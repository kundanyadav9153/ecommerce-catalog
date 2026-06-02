const products = [
{
name:"Laptop",
price:50000
},
{
name:"Mobile",
price:20000
},
{
name:"Headphones",
price:3000
}
];

const container =
document.getElementById("products");

if(container){

products.forEach(product=>{

container.innerHTML += `
<div class="card">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
</div>
`;

});

}