const category = [
    "Electronics",
    "Clothing",
    "Footwear",
    "Furniture",
    "Books"
];

const products = [
    {
        id: 1,
        pname: "Samsung Mobile",
        price: 15000,
        category: "Electronics"
    },
    {
        id: 2,
        pname: "Dell Laptop",
        price: 55000,
        category: "Electronics"
    },
    {
        id: 3,
        pname: "Men T-Shirt",
        price: 500,
        category: "Clothing"
    },
    {
        id: 4,
        pname: "Women Kurti",
        price: 1200,
        category: "Clothing"
    },
    {
        id: 5,
        pname: "Nike Shoes",
        price: 2500,
        category: "Footwear"
    },
    {
        id: 6,
        pname: "Formal Shoes",
        price: 1800,
        category: "Footwear"
    },
    {
        id: 7,
        pname: "Office Chair",
        price: 4500,
        category: "Furniture"
    },
    {
        id: 8,
        pname: "Wooden Table",
        price: 7000,
        category: "Furniture"
    },
    {
        id: 9,
        pname: "JavaScript Book",
        price: 600,
        category: "Books"
    },
    {
        id: 10,
        pname: "Python Book",
        price: 750,
        category: "Books"
    }
];

function filterPro(cat){
    let newArray = [];
    if(cat=='all'){
        newArray=products;
    }
    else{
        newArray= products.filter((item)=>{
            if(item.category==cat){
                return item
            }
        })
        console.log(newArray);
        
    }
    printProduct(newArray)
}


function printCategory(){
    let str=`<button class="btn btn-primary rounded"  onclick="filterPro('all')">All</button>`;
    category.forEach((item)=>{
        str+=`
        <button class="btn btn-primary rounded" onclick="filterPro('${item}')" >${item}</button>
        `
    })
    document.getElementById('catdiv').innerHTML=str
}
function printProduct(products){
    let str="";
    products.forEach((item,i)=>{
        str+=`
          <tr>
                                    <td>${i+1}</td>
                                    <td>${item.pname}</td>
                                    <td>${item.price}</td>
                                   
                                    <td>${item.category}</td>
                                    
                                </tr>
        `
    })
    document.getElementById('pdata').innerHTML=str
}
window.onload=()=>{
    printCategory()
    printProduct(products)
}