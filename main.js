//Animals Class
class Animals {
    constructor(population) {
        this.population = population;
    }

    //Animals eat food equal to their population
    eat(food) {
        food.consume(this.population)
    }

    //Reproduce 
    reproduce() {
        this.population *= 2;
    }
}

//Food Class
class Food {
    constructor(amount) {
        this.amount = amount;
    }

    //Reduce food when animals eat
    consume(quantity) {
        this.amount -= quantity;
    }

    //Replenish food
    addFood(quantity) {
        this.amount += quantity;
    }
}


//Main Simulation
let animals = new Animals(10);
let food = new Food(1000);
let hour = 0;

while (food.amount >= animals.population) {
    hour++;

    console.log("\n==============================");
    console.log(`\nHour ${hour} BEGINNING`);
    console.log("Animals:", animals.population);
    console.log("Food:", food.amount);

    // Animals eat
    animals.eat(food);

    // Animals reproduce
    animals.reproduce();

    // Food supply increases
    food.addFood(4000);

    console.log(`\nHour ${hour} END`);
    console.log("Animals:", animals.population);
    console.log("Food:", food.amount);
}

console.log(`\nFood supply can no longer support the animal population at hour the beginning of     ${hour + 1}.`);