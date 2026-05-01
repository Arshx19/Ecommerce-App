const mongoose = require('mongoose');
const product = require('./models/Product');
const Product = require('./models/Product');

const products = [
    {
        name:"Iphone 14pro",
        img:"https://brain-images-ssl.cdn.dixons.com/8/3/10242738/u_10242738.jpg",
        price:130000,
        desc:"very constly"
    },
    {
        name:"macbook m2 pro ",
        img:"https://tse3.mm.bing.net/th/id/OIP.6s3z_PoUJVm6W2vyTrAHMgHaEK?pid=Api&P=0&h=180",
        price:250000,
        desc:"ye toh bilkul aukat ke bahar",
    },
    {
        name:"Ipad pro",
        img:"https://tse3.mm.bing.net/th/id/OIP.eqqSVBUsz7WZtbnpcC6CMQHaIa?pid=Api&P=0&h=180",
        price:23700,
        desc:"life mai kuchh chie sirf dekhne ke liye hoti h "
    },
    {
        name:"Cocaine",
        img:"https://tse3.mm.bing.net/th/id/OIP.7LOfYStggO5QCuQ_zG3LzgHaE8?pid=Api&P=0&h=180",
        price:1000,
        desc:"very good , it makes u god"
    }

]

async function seedDB(){
    await product.insertMany(products);
    console.log("data seeded successfully");
}


module.exports= seedDB;