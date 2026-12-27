import {merge} from "./merge";

const collection_1 = [0, 1, 5, 9];
const collection_2 = [2, 6, 8];
const collection_3 = [9, 6, 4, 3, 0];

console.log("Collection 1 :", collection_1);
console.log("Collection 2 :", collection_2);
console.log("Collection 3 :", collection_3);
console.log("Result:", merge(collection_1, collection_2, collection_3));
