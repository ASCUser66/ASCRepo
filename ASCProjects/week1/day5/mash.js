function randNumGenerator(int){
    let randNum = Math.floor(Math.random() * int);
    return (randNum);
}

// let randNum = randNumGenerator(10);
// console.log(randNum);

function getHome(){
    if(process.argv[2]){
    let homelist = ["Mansion", "Castle", "Shack", "House", process.argv[2]];
    let randHome = homelist[randNumGenerator(5)];
    return(randHome);
    }
    else{
        let homelist = ["Mansion", "Castle", "Shack", "House"];
        let randHome = homelist[randNumGenerator(4)];
        return(randHome);
    }
}

function getTravelCount(){
    let travelCount = randNumGenerator(101)
    return(travelCount);
}

function getPet(){
    if(randNumGenerator(2) == 0){
    let randomPets = ["Fish", "Snake", "Arceus", "Velociraptor", "T-Rex", "Parakeet", "Dragon", "Finch"];
    let chosenPet = randomPets[randNumGenerator(8)];
    return(chosenPet);
    }
    else if(process.argv[3]){
         let chosenPet = process.argv[3];
          return(chosenPet);
    }
    else{
        let randomPets = ["Fish", "Snake", "Arceus", "Velociraptor", "T-Rex", "Parakeet", "Dragon", "Finch"];
        let chosenPet = randomPets[randNumGenerator(8)];
        return(chosenPet);
    }
}

function getJob(){
    let jobs = ["Astronaut", "Cashier", "Fast Food Worker", "Detective", "Teacher", "President", "Monarch"];
    let chosenJob = jobs[randNumGenerator(7)];
    return(chosenJob);
}

function getNetWorth(){
    let gamble = randNumGenerator(101);
    if(gamble <= 2){
        let netWorth = randNumGenerator(1000000000000000);
        return(netWorth);
    }
    else if(2 < gamble && gamble <= 10){
        let netWorth = randNumGenerator(10000000000);
        return(netWorth);
    }
    else if(10 < gamble && gamble <= 20){
        let netWorth = randNumGenerator(10000000);
        return(netWorth);
    }
    else{
        let netWorth = randNumGenerator(100000);
        return(netWorth);
    }
}

function mash(){
    console.log("You will live in a " + getHome() + " and travel to " + getTravelCount() + " countries, and have a pet " + getPet() + "! Your future job will be a " + getJob() + " (you don't get a choice), and you'll have a future net worth of $" + getNetWorth() + "!");
}

mash();
