//Revised Code C:
let Cost;
let SellPrice;
let SellFeePrice;
let Profit;

let TicketReg4 = 180;
let FrontTicket2 = 150;

Cost = TicketReg4 + FrontTicket2;
SellPrice = Cost * 1.5;
SellFeePrice = SellPrice * 0.2;
Profit =  SellPrice - Cost - SellFeePrice;

console.log("Cost:", Cost);
console.log("Selling Price:", SellPrice);
console.log("Seller Fee:", SellFeePrice);
console.log("Profit:", Profit)