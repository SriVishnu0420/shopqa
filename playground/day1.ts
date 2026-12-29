const DWC_W1 = {price: 4000,Instock: true,productname: "Dell XPS 13"};
const TAX = 0.08;
let taxAmount = DWC_W1.price * TAX;
let finalPrice = DWC_W1.price + taxAmount;

let avilablity :String;
if (DWC_W1.Instock) {
    avilablity = "Available"}
    else {
    avilablity = "Not Available"};

console.log(`The price of ${DWC_W1.productname} is $${DWC_W1.price} and its ${avilablity} in stock. The final price after tax is $${finalPrice.toFixed(2)}`);