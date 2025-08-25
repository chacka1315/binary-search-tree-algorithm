import { Tree } from "./tree.js";
const arr1 = [1, -3, 2, 0, -1, 999, -999, 3, -2];
const arr2 = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree1 = new Tree(arr1);
const tree2 = new Tree(arr2);
console.dir(tree1, { depth: null });
console.dir(tree2, { depth: null });
