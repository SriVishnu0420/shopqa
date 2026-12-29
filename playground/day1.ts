const DWC_W1 = {price: 4000,Instock: true,productname: "Dell XPS 13"};
const TAX = 0.08;
let taxAmount = DWC_W1.price * TAX;
let finalPrice = DWC_W1.price + taxAmount;

let avilablity: String;
if (DWC_W1.Instock) {
    avilablity = "Available"}
    else {
    avilablity = "Not Available"};


    let Pricerange:String;
    if (DWC_W1.price < 5000) {
        Pricerange = "Expensive"}
        else if (DWC_W1.price<3000){
            Pricerange = "Moderate"}
        else {
            Pricerange = "Cheap"
        }


console.log(`The price of ${DWC_W1.productname} is $${DWC_W1.price} and its ${avilablity} in stock. an the product price is$${Pricerange} and the final price after tax is $${finalPrice.toFixed(2)}`);