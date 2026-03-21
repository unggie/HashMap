import { HashMap } from "./hashMap.js";


const test = HashMap();
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('Water', 'Breakfast')
// console.log(test.get("Water"));
// console.log(test.get("food"));
// console.log(test.has("Water"));
// console.log(test.has("food"));

console.log(test.printMap());
console.log(test.has("hat"))
console.log(test.remove("hat"))
console.log(test.has("hat"))
console.log(test.printMap());
console.log(test.remove("Water"));
// console.log(test.clear());
console.log(test.printMap());
// // console.log(test.keys());
// // console.log(test.values());
// // console.log(test.length());
// // console.log(test.entries());
// // console.log(test.length());
// // console.log(test.remove("Water"));
// // console.log(test.entries());
// // console.log(test.length());
// console.log(test.printMap());
// test.set("Food", "Something");
// test.set("Ungweru", "Something");
// test.set("Samson", "Something");
// test.set("Qwerty", "Something");
// test.set("The End of the world it almost here", "Something");
// console.log(test.printMap());

// test.remove("Food");
// test.remove("Ungweru");
// test.remove("Samson");
// test.remove("Qwerty");
// test.remove("The End of the world it almost here");
// console.log(test.printMap());