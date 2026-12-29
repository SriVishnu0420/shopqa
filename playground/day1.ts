const   ProductName = "SuperWidget";
const   ProductPrice = 19.99;
const INstock = true;
let TAX = ProductPrice * 0.08;
let finalPrice = ProductPrice + TAX;
let avilablity :String;
if (INstock) {
    avilablity = "Available"}
    else {
    avilablity = "Not Available"};

console.log(`The price of ${ProductName} is $${ProductPrice} and its ${avilablity} in stock. The final price after tax is $${finalPrice.toFixed(2)}`);