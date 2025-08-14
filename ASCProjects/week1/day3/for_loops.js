let candyArray = ["Jolly Ranchers", "Kitkat", "Reese's", "Twix", "Skittles"];

for (let i = 0; i < candyArray.length; i++) {
    console.log(i, candyArray[i]);

    if (candyArray[i] == "Reese's") {
        break;
    }
}