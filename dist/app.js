"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Hello World!");
const genericVehicle = {
    model: "Boring generic vehicle",
    color: "Red",
    year: 1993,
    power: 60
};
console.log("Generic Vehicle:", genericVehicle);
const car = {
    model: "Ford focus",
    color: "Green",
    year: 2016,
    power: 150,
    bodyType: "Hatchback",
    wheelCount: 4
};
const plane = {
    model: "Boeing 777",
    color: "White",
    year: 2020,
    power: 170000,
    wingspan: 65
};
const boat = {
    model: "Bella",
    color: "Black",
    year: 2022,
    power: 100,
    draft: 0.42
};
console.log("Car:", car);
console.log("Plane:", plane);
console.log("Boat:", boat);
class VehicleService {
    items = [];
    add(item) {
        this.items.push(item);
    }
    list() {
        return this.items;
    }
}
const cars = new VehicleService();
const boats = new VehicleService();
cars.add(car);
boats.add(boat);
console.log("Cars:", cars.list());
console.log("Boats:", boats.list());
//# sourceMappingURL=app.js.map