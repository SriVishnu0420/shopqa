const DWC_W1 = {price: 4000,Instock: true,productname: "Dell XPS 13",OrederStaus: "Shipped"};
const TAX = 0.08;
let taxAmount = DWC_W1.price * TAX;
let finalPrice = DWC_W1.price + taxAmount;


let avilablity: String;
if (DWC_W1.Instock) {
    avilablity = "Available"}
    else {
    avilablity = "Not Available"};


    let Pricerange:String;
    if (DWC_W1.price < 3000) {
  Pricerange = "Cheap";
} else if (DWC_W1.price < 5000) {
  Pricerange = "Moderate";
} else {
  Pricerange = "Expensive";
}
        
        let ODDescription :String;

        switch (DWC_W1.OrederStaus) {
            case "Shipped":
                ODDescription = "Your order has been shipped.";
                break;
            case "Processing":
                ODDescription = "Your order is being processed.";
                break;
            case "Delivered":
                ODDescription = "Your order has been delivered.";
                break;
            default:
                ODDescription = "Unknown order status.";
    }

console.log(`The price of ${DWC_W1.productname} is $${DWC_W1.price} and its ${avilablity} in stock. an the product price is$${Pricerange} and the final price after tax is $${finalPrice.toFixed(2)} And your order status is ${DWC_W1.OrederStaus} and ${ODDescription}.`);